import io
import os
import re
import json
import tempfile
from pathlib import Path
from typing import List, Dict, Any, Optional

import pypdf
import edge_tts
from fastapi import FastAPI, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse, HTMLResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI(title="ระบบฝึกซ้อมสัมภาษณ์ภาษาญี่ปุ่น 面接練習")

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
TEMPLATES_DIR = BASE_DIR / "templates"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)

app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

# =========================================================
# Models
# =========================================================
class TTSRequest(BaseModel):
    text: str
    step: int = 1
    rate: str = "+0%"

class ProgressPayload(BaseModel):
    unlockedStage: int = 1
    clearedStages: List[int] = []
    stageStars: Dict[str, int] = {}
    stageScores: Dict[str, int] = {}
    uploadedPdfAnalysis: Optional[Dict[str, Any]] = None

# =========================================================
# Helper: จัดการไฟล์บันทึกข้อมูลผู้เล่น
# =========================================================
def get_user_file(username: str) -> Path:
    safe_name = re.sub(r"[^a-zA-Z0-9ก-๙_-]", "_", username.strip()) or "guest"
    return DATA_DIR / f"user_{safe_name}.json"

def load_user_data(username: str) -> Dict[str, Any]:
    path = get_user_file(username)
    if path.exists():
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {
        "unlockedStage": 1,
        "clearedStages": [],
        "stageStars": {},
        "stageScores": {},
        "uploadedPdfAnalysis": None
    }

def save_user_data(username: str, data: Dict[str, Any]) -> None:
    path = get_user_file(username)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

def cleanup_temp_file(filepath: str) -> None:
    try:
        if os.path.exists(filepath):
            os.remove(filepath)
    except Exception:
        pass

# =========================================================
# Helper: วิเคราะห์ข้อความ PDF Portfolio
# =========================================================
def analyze_portfolio_text(raw_text: str, filename: str, num_pages: int) -> Dict[str, Any]:
    clean_text = re.sub(r"\s+", " ", raw_text).strip()

    skill_matchers = [
        {"label": "UI/UX", "pattern": r"ui/ux|ux/ui|figma|wireframe|prototype|usability|อินเทอร์เฟซ|ออกแบบหน้าจอ", "jp": "UIデザイン"},
        {"label": "Graphic", "pattern": r"illustrator|photoshop|lightroom|graphic|poster|branding|logo|กราฟิก|โปสเตอร์|โลโก้", "jp": "グラフィックデザイン"},
        {"label": "Web Dev", "pattern": r"html|css|javascript|react|php|mysql|web|เว็บไซต์|เว็บแอป", "jp": "Web開発"},
        {"label": "Python / AI", "pattern": r"python|opencv|numpy|scikit|computer vision|iot|ai|machine learning", "jp": "Pythonと画像処理"},
        {"label": "Mobile / C#", "pattern": r"c#|\.net|maui|xaml|java|android|แอปพลิเคชัน", "jp": "アプリ開発"},
        {"label": "3D / Game", "pattern": r"unity|maya|3d|rigging|render|blender|sketchup|game|แอนิเมชัน|เกม", "jp": "3D制作とゲーム開発"},
        {"label": "Video / Motion", "pattern": r"after effects|davinci|premiere|video|motion|ตัดต่อ", "jp": "映像制作"},
    ]

    detected = []
    keywords_for_check = []

    for item in skill_matchers:
        m = re.search(item["pattern"], clean_text, re.IGNORECASE)
        if m:
            detected.append(item)
            if m.group(0):
                keywords_for_check.append(m.group(0).lower())

    detected_labels = [d["label"] for d in detected] if detected else ["Portfolio"]
    main_jp_skill = detected[0]["jp"] if detected else "デジタル作品"
    second_jp_skill = detected[1]["jp"] if len(detected) > 1 else "デザインとプログラミング"

    stopwords = {"the", "and", "for", "with", "from", "this", "that", "page", "portfolio", "project", "design", "using"}
    proper_words = re.findall(r"[A-Za-z][A-Za-z0-9+#.-]{2,}", clean_text)
    for w in dict.fromkeys(w.lower() for w in proper_words):
        if w not in stopwords:
            keywords_for_check.append(w)
        if len(keywords_for_check) >= 15:
            break

    is_rich = len(clean_text) >= 60

    pitch_samples = {
        "2": {
            "jp": f"ポートフォリオに掲載した{main_jp_skill}の作品を紹介します。私は企画と{second_jp_skill}を担当しました。",
            "y": f"ぽーとふぉりおにけいさいした{main_jp_skill}のさくひんをしょうかいします。わたしはきかくと{second_jp_skill}をたんとうしました。",
            "th": f"ขอแนะนำผลงาน {main_jp_skill} ใน Portfolio ฉันรับผิดชอบการวางแผนและทำ {second_jp_skill} ครับ/ค่ะ"
        },
        "3": {
            "jp": f"ポートフォリオの主力作品である{main_jp_skill}についてご説明いたします。設計から{second_jp_skill}の実装まで一貫して取り組みました。",
            "y": f"ぽーとふぉりおのしゅりょくさくひんである{main_jp_skill}についてごせつめいいたします。せっけいから{second_jp_skill}のじっそうまでいっかんしてとりくみました。",
            "th": f"ขออธิบายผลงานหลักด้าน {main_jp_skill} ใน Portfolio รับผิดชอบตั้งแต่ออกแบบจนถึงพัฒนา {second_jp_skill} ครับ/ค่ะ"
        }
    }

    questions = [
        {
            "topic": "จุดที่ตั้งใจออกแบบ / อุปสรรค",
            "qJp": f"発表ありがとうございます。まず、ファイルにある「{main_jp_skill}」について、一番工夫した点や大変だったことを教えてください。" if is_rich else "発表ありがとうございます。まず、ポートフォリオの中で一番工夫した点や大変だったことを教えてください。",
            "qYomi": f"はっぴょうありがとうございます。まず、ふぁいるにある「{main_jp_skill}」について、いちばんくふうしたてんやたいへんだったことをおしえてください。" if is_rich else "はっぴょうありがとうございます。まず、ぽーとふぉりおのなかでいちばんくふうしたてんやたいへんだったことをおしえてください。",
            "qTh": f'ขอบคุณที่นำเสนอครับ/ค่ะ ข้อแรก เกี่ยวกับ "{detected_labels[0]}" ในไฟล์ ช่วยเล่าจุดที่ตั้งใจออกแบบหรือส่วนที่ยากที่สุดให้ฟังหน่อย' if is_rich else "ขอบคุณที่นำเสนอครับ/ค่ะ ข้อแรก ช่วยเล่าจุดที่ตั้งใจออกแบบหรือส่วนที่ยากที่สุดในผลงานนี้ให้ฟังหน่อย",
            "ans": {
                "2": {
                    "jp": "ユーザーが直感的に使えるように画面構成を工夫しました。何度もテストと調整を繰り返して完成させました。",
                    "y": "ゆーざーがちょっかんてきにつかえるようにがめんこうせいをくふうしました。なんどもてすととちょうせいをくりかえしてかんせいさせました。",
                    "th": "ออกแบบโครงสร้างหน้าจอให้ผู้ใช้เข้าใจได้ทันที และทดสอบปรับปรุงซ้ำหลายครั้งจนเสร็จครับ/ค่ะ"
                },
                "3": {
                    "jp": "使いやすさと機能性の両立にこだわりました。課題を分析し、改善を重ねることで完成度を高めました。",
                    "y": "つかいやすさときのうせいのりょうりつにこだわりました。かだいをぶんせきし、かいぜんをかさねることでかんせいどをたかめました。",
                    "th": "พิถีพิถันให้ใช้งานง่ายควบคู่กับประสิทธิภาพ วิเคราะห์ปัญหาและปรับปรุงจนงานสมบูรณ์ครับ/ค่ะ"
                }
            }
        },
        {
            "topic": "เครื่องมือที่ใช้ / บทบาทหน้าที่",
            "qJp": f"なるほど。この作品では「{second_jp_skill}」なども使われていますが、具体的にどの部分を担当し、どんなツールを使いましたか。" if is_rich else "なるほど。この作品を制作する際、具体的にどの部分を担当し、どのようなツールや技術を使いましたか。",
            "qYomi": f"なるほど。このさくひんでは「{second_jp_skill}」などもつかわれていますが、ぐたいてきにどのぶぶんをたんとうし、どんなつーるをつかいましたか。" if is_rich else "なるほど。このさくひんをせいさくするさい、ぐたいてきにどのぶぶんをたんとうし、どのようなつーるやぎじゅつをつかいましたか。",
            "qTh": f'เข้าใจแล้วครับ/ค่ะ ข้อที่สอง ในงานนี้มีการใช้ "{detected_labels[1] if len(detected_labels) > 1 else detected_labels[0]}" ด้วย อยากทราบว่าคุณรับผิดชอบส่วนไหนและใช้เครื่องมืออะไรบ้าง' if is_rich else "เข้าใจแล้วครับ/ค่ะ ข้อที่สอง ตอนทำผลงานนี้คุณรับผิดชอบส่วนไหนเป็นหลัก และใช้เครื่องมือหรือเทคโนโลยีอะไรบ้าง",
            "ans": {
                "2": {
                    "jp": f"主に企画とデザインを担当しました。{second_jp_skill}を活用して、見やすくて分かりやすい形に仕上げました。",
                    "y": f"おもにきかくとでざいんをたんとうしました。{second_jp_skill}をかつようして、みやすくてわかりやすいかたちにしあげました。",
                    "th": f"หลักๆ รับผิดชอบการวางแผนและออกแบบ โดยใช้ {second_jp_skill} ช่วยให้ผลงานดูง่ายและชัดเจนครับ/ค่ะ"
                },
                "3": {
                    "jp": f"要件定義からUI設計、実装まで幅広く担当いたしました。{second_jp_skill}を適切に選定し、効率的に制作を進めました。",
                    "y": f"ようけんていぎからUIせっけい、じっそうまではばひろくたんとういたしました。{second_jp_skill}をてきせつにせんていし、こうりつてきにせいさくをすすめました。",
                    "th": f"รับผิดชอบตั้งแต่กำหนดขอบเขตงาน ออกแบบ UI จนถึงพัฒนาจริง โดยเลือกใช้ {second_jp_skill} ให้เหมาะสมเพื่อให้งานมีประสิทธิภาพครับ/ค่ะ"
                }
            }
        },
        {
            "topic": "สิ่งที่ได้เรียนรู้ / การต่อยอด",
            "qJp": "最後に、この作品を通して学んだことは何ですか。また、今後改善するとしたらどこを直したいですか。",
            "qYomi": "さいごに、このさくひんをとおしてまなんだことはなんですか。また、こんごかいぜんするとしたらどこをなおしたいですか。",
            "qTh": "ข้อสุดท้าย จากการทำผลงานนี้คุณได้เรียนรู้อะไรบ้าง และหากมีโอกาสปรับปรุงต่อ อยากพัฒนาจุดไหนเพิ่มเติม",
            "ans": {
                "2": {
                    "jp": "使う人の視点で考える大切さを学びました。今後はさらに操作スピードと使いやすさを改善したいと考えております。",
                    "y": "つかうひとのしてんでかんがえるたいせつさをまなびました。こんごはさらにそうさすぴーどとつかいやすさをかいぜんしたいとかんがえております。",
                    "th": "ได้เรียนรู้ความสำคัญของการคิดจากมุมมองผู้ใช้ ในอนาคตตั้งใจจะปรับปรุงความเร็วและความสะดวกในการใช้งานเพิ่มครับ/ค่ะ"
                },
                "3": {
                    "jp": "技術力だけでなく、ユーザー目線で課題を解決する力を学びました。今後は実際のフィードバックをもとに、さらに実用性を高めていきたいと考えております。",
                    "y": "ぎじゅつりょくだけでなく、ゆーざーめせんでかだいをかいけつするちからをまなびました。こんごはじっさいのふぃーどばっくをもとに、さらにじつようせいをたかめていきたいとかんがえております。",
                    "th": "ไม่ได้เรียนรู้แค่ด้านเทคนิค แต่ได้ฝึกทักษะการแก้ปัญหาจากมุมมองผู้ใช้ ในอนาคตตั้งใจจะนำฟีดแบ็กจริงมาต่อยอดให้ใช้งานได้จริงมากยิ่งขึ้นครับ/ค่ะ"
                }
            }
        }
    ]

    return {
        "fileName": filename,
        "numPages": num_pages,
        "charCount": len(clean_text),
        "isRich": is_rich,
        "mainJpSkill": main_jp_skill,
        "secondJpSkill": second_jp_skill,
        "detectedLabels": detected_labels,
        "keywordsForCheck": list(dict.fromkeys(keywords_for_check)),
        "pitchSamples": pitch_samples,
        "questions": questions
    }

# =========================================================
# Routes & API Endpoints
# =========================================================
@app.get("/", response_class=HTMLResponse)
async def serve_index():
    index_path = TEMPLATES_DIR / "index.html"
    return index_path.read_text(encoding="utf-8")

@app.post("/api/tts")
async def generate_tts(req: TTSRequest, background_tasks: BackgroundTasks):
    text = req.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="ไม่มีข้อความสำหรับสร้างเสียง")

    # รองรับทั้งค่า step แบบระดับ (2, 3) และเลขด่าน (201+, 301+)
    is_male = req.step in (2, 3) or req.step >= 200
    is_hard = req.step == 3 or req.step >= 300

    voice = "ja-JP-KeitaNeural" if is_male else "ja-JP-NanamiNeural"
    pitch = "-2Hz" if is_hard else "+0Hz"

    tmp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".mp3")
    tmp_path = tmp_file.name
    tmp_file.close()

    try:
        communicate = edge_tts.Communicate(text, voice, rate=req.rate, pitch=pitch)
        await communicate.save(tmp_path)
        if not os.path.exists(tmp_path) or os.path.getsize(tmp_path) == 0:
            raise ValueError("Empty audio file generated")
    except Exception as e:
        cleanup_temp_file(tmp_path)
        # ส่งสถานะ 204 (No Content) แทน 500 เพื่อไม่ให้เกิด Error ใน Log เมื่อเซิร์ฟเวอร์ Cloud ถูกบล็อก
        print(f"TTS Fallback triggered: {e}")
        return Response(status_code=204)

    background_tasks.add_task(cleanup_temp_file, tmp_path)
    return FileResponse(tmp_path, media_type="audio/mpeg", filename="voice.mp3")

@app.post("/api/analyze-pdf")
async def analyze_pdf(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="กรุณาอัปโหลดไฟล์ .pdf เท่านั้น")

    content = await file.read()
    try:
        reader = pypdf.PdfReader(io.BytesIO(content))
        max_pages = min(len(reader.pages), 15)
        extracted = []
        for idx in range(max_pages):
            extracted.append(reader.pages[idx].extract_text() or "")
        combined_text = "\n".join(extracted)
        return analyze_portfolio_text(combined_text, file.filename, len(reader.pages))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"ไม่สามารถอ่านไฟล์ PDF ได้: {str(e)}")

@app.get("/api/progress/{username}")
async def api_get_progress(username: str):
    return load_user_data(username)

@app.post("/api/progress/{username}")
async def api_save_progress(username: str, payload: ProgressPayload):
    save_user_data(username, payload.model_dump())
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
