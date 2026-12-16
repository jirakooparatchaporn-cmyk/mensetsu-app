const $ = s => document.querySelector(s);
let activeStageId = 1;
let currentUser = "";

/* =========================================================
   โครงสร้างเกมระดับเดียว 14 ด่านต่อเนื่อง (5 + 4 + 5 ด่าน)
   ========================================================= */
const ZONES = [
  {
    step: 1,
    lvl: "Easy",
    codePrefix: "10",
    title: "Easy • พื้นฐานคำศัพท์และการแนะนำตัว",
    desc: "ไต่ระดับคำศัพท์ และฝึกพูดแนะนำตัวทีละส่วน",
    img: "/static/images/n5.jpg",
    stages: [
      { id: 1,  code: "STAGE 101", type: 1, icon: "🌱", jp: "基本単語 ①", name: "คำศัพท์พื้นฐาน ชุดที่ 1", sub: "ปูพื้นฐานคำศัพท์แนะนำตัว 4 คำแรก", vocabKey: "s1_4" },
      { id: 2,  code: "STAGE 102", type: 1, icon: "🪴", jp: "基本単語 ②", name: "คำศัพท์พื้นฐาน ชุดที่ 2", sub: "เพิ่มคลังคำศัพท์การเรียน 8 คำ", vocabKey: "s1_8" },
      { id: 3,  code: "STAGE 103", type: 1, icon: "📖", jp: "基本単語 ③", name: "คำศัพท์พื้นฐาน ชุดที่ 3", sub: "ทบทวนและขยายคำศัพท์พื้นฐานครบ 12 คำ", vocabKey: "s1_12" },
      { id: 4,  code: "STAGE 104", type: 2, icon: "🙋🏻‍♀️", jp: "自己紹介 ①", name: "ภารกิจแนะนำตัว ตอนที่ 1", sub: "ฝึกพูดทักทาย ชื่อ มหาวิทยาลัย สิ่งที่เรียน", introKey: "step1_part1" },
      { id: 5,  code: "STAGE 105", type: 2, icon: "✨", jp: "自己紹介 ②", name: "ภารกิจแนะนำตัว ตอนที่ 2", sub: "ฝึกพูดจุดแข็ง ความตั้งใจ ประโยคปิดท้าย", introKey: "step1_part2" }
    ]
  },
  {
    step: 2,
    lvl: "Medium",
    codePrefix: "20",
    title: "Medium • การนำเสนอโปรเจกต์และ Portfolio",
    desc: "ยกระดับสู่คำศัพท์โปรเจกต์ แนะนำผลงาน และตอบคำถามการทำงานพื้นฐาน",
    img: "/static/images/n4.jpg",
    stages: [
      { id: 6,  code: "STAGE 201", type: 1, icon: "💼", jp: "実践単語", name: "คำศัพท์โปรเจกต์และการทำงาน", sub: "คำศัพท์เกี่ยวกับการพัฒนาผลงาน บทบาท คำสุภาพ", vocabKey: "s2_12" },
      { id: 7,  code: "STAGE 202", type: 2, icon: "🚀", jp: "プロジェクト紹介", name: "แนะนำตัวพร้อมนำเสนอโปรเจกต์", sub: "การแนะนำตัวพื้นฐานเข้ากับการแนะนำโปรเจกต์", introKey: "step2_project" },
      { id: 8,  code: "STAGE 203", type: 3, icon: "💬", jp: "基本質疑応答", name: "ตอบคำถามการทำงานพื้นฐาน", sub: "ฝึกตอบคำถามเหตุผลที่ฝึกงาน จุดอ่อน", qaKey: "step2" },
      { id: 9,  code: "STAGE 204", type: 4, icon: "🎨", jp: "ポートフォリオ", name: "พรีเซนต์ผลงาน Portfolio", sub: "อัปโหลดไฟล์ PDF พรีเซนต์ผลงานและตอบคำถาม 3 ข้อ", pfKey: "step2" }
    ]
  },
  {
    step: 3,
    lvl: "Hard",
    codePrefix: "30",
    title: "Hard • สัมภาษณ์เชิงวิชาการและสนามจริง",
    desc: "คำศัพท์เชิงวิชาการ Keigo คำถามเชิงลึก และสนามสอบสัมภาษณ์จริง",
    img: "/static/images/n3.jpg",
    stages: [
      { id: 10, code: "STAGE 301", type: 1, icon: "📚", jp: "専門・敬語単語", name: "คำศัพท์เชิงวิชาการและ Keigo", sub: "คำศัพท์ขั้นสูงสำหรับอธิบายงานวิจัยและศัพท์ถ่อมตัว", vocabKey: "s3_15" },
      { id: 11, code: "STAGE 302", type: 2, icon: "👔", jp: "高度自己紹介", name: "แนะนำตัวเชิงวิชาการแบบมืออาชีพ", sub: "แนะนำตัวและผลงานโดยใช้รูปถ่อมตัว อย่างสมบูรณ์", introKey: "step3_academic" },
      { id: 12, code: "STAGE 303", type: 3, icon: "💡", jp: "学術・技術質問", name: "ตอบคำถามเชิงวิชาการและโปรเจกต์", sub: "ตอบคำถามเจาะลึกด้านเทคนิค การแก้ปัญหา และเป้าหมายอาชีพ", qaKey: "step3" },
      { id: 13, code: "STAGE 304", type: 4, icon: "📐", jp: "技術プレゼン", name: "พรีเซนต์ Portfolio เชิงเทคนิค", sub: "อัปโหลด PDF นำเสนอเชิงลึกรับมือคำถามระดับหัวหน้า", pfKey: "step3" },
      { id: 14, code: "STAGE 305", type: 5, icon: "🏆", jp: "最終面接 (BOSS)", name: "สนามสอบสัมภาษณ์จริง", sub: "สอบสัมภาษณ์จริง 4 ช่วงต่อเนื่อง (เกณฑ์ผ่าน 80+ คะแนน)", bossKey: "step3" }
    ]
  }
];

const ALL_STAGES = ZONES.flatMap(z => z.stages.map(st => ({ ...st, step: z.step, lvl: z.lvl, img: z.img, zoneTitle: z.title })));
const TOTAL_STAGES = ALL_STAGES.length;
const MAX_STARS = TOTAL_STAGES * 3;

function getStageMeta(stageId){
  return ALL_STAGES.find(s => s.id === stageId) || ALL_STAGES[0];
}

/* =========================================================
   ระบบเสียงเอฟเฟกต์ UI
   ========================================================= */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let actx = null;
function playSfx(type){
  try{
    if(!actx) actx = new AudioCtx();
    if(actx.state === "suspended") actx.resume();
    const now = actx.currentTime;
    const osc = actx.createOscillator();
    const gain = actx.createGain();
    osc.connect(gain);
    gain.connect(actx.destination);

    if(type === "pop"){
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now); osc.stop(now + 0.09);
    } else if(type === "flip"){
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.12);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.start(now); osc.stop(now + 0.13);
    } else if(type === "clear"){
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const o = actx.createOscillator();
        const g = actx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(freq, now + idx * 0.09);
        g.gain.setValueAtTime(0.14, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);
        o.connect(g); g.connect(actx.destination);
        o.start(now + idx * 0.09); o.stop(now + idx * 0.09 + 0.26);
      });
    } else if(type === "bad"){
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(130, now + 0.25);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now); osc.stop(now + 0.26);
    }
  }catch(e){}
}

document.addEventListener("click", e => {
  if(e.target.closest("button") && !e.target.closest("#fcFlipBtn") && !e.target.closest("#fcScene") && !e.target.closest(".vq-choice-btn")){
    playSfx("pop");
  }
});

/* =========================================================
   ระบบบันทึกความก้าวหน้าผ่าน FastAPI (/api/progress/{user})
   ========================================================= */
let unlockedStage = 1;
let clearedStages = [];
let stageStars = {};
let stageScores = {};
let uploadedPdfAnalysis = null;

async function fetchUserProgress(username){
  try {
    const res = await fetch(`/api/progress/${encodeURIComponent(username)}`);
    if(res.ok){
      const data = await res.json();
      unlockedStage = data.unlockedStage || 1;
      clearedStages = data.clearedStages || [];
      stageStars = data.stageStars || {};
      stageScores = data.stageScores || {};
      uploadedPdfAnalysis = data.uploadedPdfAnalysis || null;
    }
  } catch(e){
    console.error("โหลดข้อมูลไม่สำเร็จ:", e);
  }
}

async function saveProgress(){
  renderMap();
  if(!currentUser) return;
  try {
    await fetch(`/api/progress/${encodeURIComponent(currentUser)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        unlockedStage,
        clearedStages,
        stageStars,
        stageScores,
        uploadedPdfAnalysis
      })
    });
  } catch(e){
    console.error("บันทึกข้อมูลไม่สำเร็จ:", e);
  }
}

function savePortfolioAnalysis(data){
  uploadedPdfAnalysis = data;
  saveProgress();
}

function showClearToast(msg){
  const old = $(".toast-clear"); if(old) old.remove();
  const div = document.createElement("div");
  div.className = "toast-clear";
  div.textContent = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 3400);
}

function calcStarsFromScore(score){
  if(score >= 90) return 3;
  if(score >= 75) return 2;
  return 1;
}

function completeStage(stageId, score = 100){
  const meta = getStageMeta(stageId);
  let isNewClear = false;
  if(!clearedStages.includes(stageId)){
    clearedStages.push(stageId);
    isNewClear = true;
  }
  const earnedStars = calcStarsFromScore(score);
  if(!stageStars[stageId] || earnedStars > stageStars[stageId]){
    stageStars[stageId] = earnedStars;
  }
  if(!stageScores[stageId] || score > stageScores[stageId]){
    stageScores[stageId] = score;
  }
  if(stageId >= unlockedStage && unlockedStage < TOTAL_STAGES){
    unlockedStage = stageId + 1;
  }
  saveProgress();
  playSfx("clear");
  if(isNewClear){
    showClearToast(`🎉 ผ่าน ${meta.code} (${"⭐".repeat(earnedStars)}) ปลดล็อกด่านถัดไปแล้ว!`);
  } else {
    showClearToast(`✨ บันทึกสถิติใหม่ ${meta.code}: ${"⭐".repeat(earnedStars)}`);
  }
}

/* =========================================================
   สร้างเส้นทางแผนที่แบบไดนามิก
   ========================================================= */
function buildZoneSvgPath(stageCount){
  const rowH = 132;
  const pts = Array.from({length: stageCount}, (_, i) => ({
    x: (i % 2 === 0) ? 65 : 375,
    y: i * rowH + 66
  }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for(let i = 0; i < pts.length - 1; i++){
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const ym = (p1.y + p2.y) / 2;
    const dir = p2.x > p1.x ? 1 : -1;
    d += ` L ${p1.x} ${ym - 20} Q ${p1.x} ${ym} ${p1.x + dir * 20} ${ym} L ${p2.x - dir * 20} ${ym} Q ${p2.x} ${ym} ${p2.x} ${ym + 20} L ${p2.x} ${p2.y}`;
  }
  return d;
}

function buildAllZonesHTML(){
  $("#allZonesContainer").innerHTML = ZONES.map((z, zIdx) => {
    const firstId = z.stages[0].id;
    const lastId = z.stages[z.stages.length - 1].id;
    const svgH = z.stages.length * 132 + 2;
    const pathD = buildZoneSvgPath(z.stages.length);

    const rowsHtml = z.stages.map((st, idx) => {
      const side = (idx % 2 === 0) ? "left" : "right";
      return `
        <div class="stage-row ${side}" id="row-${st.id}">
          <button type="button" class="stage-node" id="node-${st.id}" data-stage="${st.id}">${st.icon}</button>
          <div class="stage-info">
            <span class="stage-code">${st.code} • ${st.jp}</span>
            <span class="stage-name">${st.name}</span>
            <span class="stage-sub">${st.sub}</span>
            <span class="stage-stars" id="stars-${st.id}">☆☆☆</span>
          </div>
        </div>
      `;
    }).join("");

    const connectorHtml = zIdx < ZONES.length - 1 ? `
      <div class="zone-connector">
        <div class="zone-connector-line" id="conn-line-${zIdx}"></div>
        <span>▼ ${ZONES[zIdx + 1].lvl}: ${ZONES[zIdx + 1].title.split("• ")[1]} ▼</span>
      </div>
    ` : "";

    return `
      <div class="zone-section z-${z.step}" id="zone-step-${z.step}">
        <div class="zone-banner z-${z.step}">
          <img class="zone-avatar" src="${z.img}" alt="${z.lvl}">
          <div class="zone-meta">
            <span class="zone-badge">${z.lvl.toUpperCase()} • ด่านที่ ${firstId}–${lastId}</span>
            <span class="zone-title">${z.title}</span>
            <span class="zone-desc">${z.desc}</span>
          </div>
        </div>

        <div class="map-container">
          <svg class="map-svg" viewBox="0 0 440 ${svgH}" preserveAspectRatio="none">
            <path class="path-bg" d="${pathD}" />
            <path id="activePathLine-${z.step}" class="path-active" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="${pathD}" />
          </svg>
          ${rowsHtml}
        </div>
      </div>
      ${connectorHtml}
    `;
  }).join("");

  document.querySelectorAll(".stage-node").forEach(node => {
    node.onclick = () => {
      const sid = Number(node.dataset.stage);
      if(sid > unlockedStage){
        triggerAnim(node, "anim-pop");
        showClearToast("🔒 กรุณาผ่านด่านก่อนหน้าเพื่อปลดล็อกด่านนี้");
        return;
      }
      enterStage(sid);
    };
  });
}

function renderMap(){
  const totalCleared = clearedStages.length;
  $("#progCount").textContent = `${totalCleared} / ${TOTAL_STAGES}`;
  $("#progBar").style.width = `${(totalCleared / TOTAL_STAGES) * 100}%`;

  let sumStars = 0;
  for(let i = 1; i <= TOTAL_STAGES; i++) sumStars += (stageStars[i] || 0);
  $("#totalStarsText").textContent = `${sumStars} / ${MAX_STARS}`;

  $("#openCertBtn").classList.toggle("hide", totalCleared < TOTAL_STAGES);

  ZONES.forEach((z, zIdx) => {
    const firstId = z.stages[0].id;
    const lastId = z.stages[z.stages.length - 1].id;
    const span = Math.max(1, lastId - firstId);
    let pct = 0;
    if(unlockedStage >= lastId) pct = 100;
    else if(unlockedStage > firstId) pct = ((unlockedStage - firstId) / span) * 100;
    const lineEl = $(`#activePathLine-${z.step}`);
    if(lineEl) lineEl.style.strokeDashoffset = String(100 - pct);

    const connEl = $(`#conn-line-${zIdx}`);
    if(connEl) connEl.classList.toggle("active", unlockedStage > lastId);
  });

  for(let i = 1; i <= TOTAL_STAGES; i++){
    const node = $(`#node-${i}`);
    const row = $(`#row-${i}`);
    const starsEl = $(`#stars-${i}`);
    if(!node) continue;

    const isDone = clearedStages.includes(i);
    const isLocked = i > unlockedStage;
    const isCurrent = (i === unlockedStage && !isDone);

    node.className = "stage-node" + (isDone ? " done" : isCurrent ? " current" : isLocked ? " locked" : "");
    row.classList.toggle("locked", isLocked);

    const sCount = stageStars[i] || 0;
    starsEl.textContent = "⭐".repeat(sCount) + "☆".repeat(3 - sCount);
    starsEl.style.color = sCount > 0 ? "#e69900" : "var(--mute)";

    node.querySelectorAll(".stage-badge, .stage-avatar").forEach(el => el.remove());

    if(isDone){
      const b = document.createElement("span");
      b.className = "stage-badge";
      b.textContent = "✓";
      node.appendChild(b);
    }
    if(i === unlockedStage){
      const av = document.createElement("span");
      av.className = "stage-avatar";
      av.textContent = "😊";
      node.appendChild(av);
    }
  }
}

$("#unlockAllBtn").onclick = () => {
  unlockedStage = TOTAL_STAGES;
  clearedStages = Array.from({length: TOTAL_STAGES}, (_, i) => i + 1);
  for(let i = 1; i <= TOTAL_STAGES; i++){
    stageStars[i] = 3;
    stageScores[i] = 95;
  }
  saveProgress();
  playSfx("clear");
  showClearToast(`🔓 ปลดล็อกครบทั้ง ${TOTAL_STAGES} ด่าน (${MAX_STARS} ดาว) สำหรับ Demo แล้ว`);
};

$("#resetProgBtn").onclick = () => {
  unlockedStage = 1;
  clearedStages = [];
  stageStars = {};
  stageScores = {};
  savePortfolioAnalysis(null);
  applyStageTheme(getStageMeta(1));
  saveProgress();
  showClearToast("🔄 รีเซ็ตสถิติกลับไปด่านแรก (STAGE 101) แล้ว");
};

$("#openCertBtn").onclick = () => {
  $("#certUserName").textContent = $("#showUser").textContent;
  let sumStars = 0;
  for(let i = 1; i <= TOTAL_STAGES; i++) sumStars += (stageStars[i] || 0);
  $("#certStars").textContent = `⭐ ${sumStars} / ${MAX_STARS} ดาว`;
  $("#certScoreStep2").textContent = `${stageScores[9] || 90} / 100 คะแนน`;
  $("#certScoreBoss").textContent = `${stageScores[14] || 94} / 100 คะแนน`;
  openMainView("viewCert");
  playSfx("clear");
};

function triggerAnim(el, cls){
  if(!el) return;
  el.classList.remove("anim-view", "anim-pop");
  void el.offsetWidth;
  el.classList.add(cls);
}

async function enterApp(username){
  currentUser = username;
  sessionStorage.setItem("jikoshoukai_user", username);
  $("#showUser").textContent = username;
  await fetchUserProgress(username);

  $("#loginScreen").classList.add("hide");
  $("#appMain").classList.remove("hide");
  const curMeta = getStageMeta(Math.min(TOTAL_STAGES, unlockedStage));
  applyStageTheme(curMeta);
  openMainView("viewHub");
}

function exitApp(){
  currentUser = "";
  sessionStorage.removeItem("jikoshoukai_user");
  stopCurrentAudio();
  document.documentElement.removeAttribute("data-step-theme");
  $("#uPass").value = "";
  $("#loginErr").classList.add("hide");
  $("#appMain").classList.add("hide");
  $("#loginScreen").classList.remove("hide");
  triggerAnim($(".login-box"), "anim-pop");
}

$("#loginForm").onsubmit = e => {
  e.preventDefault();
  const name = $("#uName").value.trim();
  const pass = $("#uPass").value.trim();
  if(!name || !pass){
    $("#loginErr").textContent = "กรุณากรอกชื่อผู้ใช้งานและรหัสผ่านให้ครบถ้วน";
    $("#loginErr").classList.remove("hide");
    triggerAnim($("#loginErr"), "anim-pop");
    return;
  }
  $("#loginErr").classList.add("hide");
  enterApp(name);
};

$("#guestLoginBtn").onclick = () => enterApp("Guest Mode");
$("#logoutBtn").onclick = exitApp;

/* =========================================================
   คลังคำศัพท์และบทเรียน
   ========================================================= */
const VOCAB_STEP1_POOL = [
  {jp:"私",say:"わたくし",yomi:"わたくし / わたし",th:"ดิฉัน / ผม (ในการสัมภาษณ์ใช้ わたくし จะสุภาพที่สุด)"},
  {jp:"大学",yomi:"だいがく",th:"มหาวิทยาลัย"},
  {jp:"学生",yomi:"がくせい",th:"นักศึกษา"},
  {jp:"よろしくお願いします",yomi:"よろしくおねがいします",th:"ขอฝากเนื้อฝากตัวด้วยครับ/ค่ะ"},
  {jp:"勉強",yomi:"べんきょう",th:"การเรียน / การศึกษา"},
  {jp:"デザイン",yomi:"でざいん",th:"การออกแบบ"},
  {jp:"長所",yomi:"ちょうしょ",th:"ข้อดี / จุดแข็ง"},
  {jp:"真面目",yomi:"まじめ",th:"ตั้งใจจริง / ขยันขันแข็ง"},
  {jp:"学部",yomi:"がくぶ",th:"คณะ"},
  {jp:"プログラミング",yomi:"ぷろぐらみんぐ",th:"การเขียนโปรแกรม"},
  {jp:"毎日",yomi:"まいにち",th:"ทุกวัน"},
  {jp:"練習",yomi:"れんしゅう",th:"การฝึกซ้อม"}
];

const VOCAB_BANK = {
  s1_4: VOCAB_STEP1_POOL.slice(0, 4),
  s1_8: VOCAB_STEP1_POOL.slice(0, 8),
  s1_12: VOCAB_STEP1_POOL.slice(0, 12),
  s2_12: [
    {jp:"御社",say:"おんしゃ",yomi:"おんしゃ",th:"บริษัทของท่าน (ใช้เวลา 'พูด' สัมภาษณ์เท่านั้น)"},
    {jp:"貴社",yomi:"きしゃ",th:"บริษัทของท่าน (ใช้เวลา 'เขียน' เอกสารสมัครงาน)"},
    {jp:"〜と申します",say:"ともうします",yomi:"〜ともうします",th:"ชื่อว่า... (รูปถ่อมตัวของ と言います)"},
    {jp:"在籍しています",yomi:"ざいせきしています",th:"กำลังศึกษาอยู่ / สังกัดอยู่"},
    {jp:"志望動機",yomi:"しぼうどうき",th:"เหตุผลในการสมัครงาน / ฝึกงาน"},
    {jp:"強み",yomi:"つよみ",th:"จุดแข็ง / จุดเด่น"},
    {jp:"弱み",yomi:"よわみ",th:"จุดอ่อน / สิ่งที่กำลังปรับปรุง"},
    {jp:"プロジェクト",yomi:"ぷろじぇくと",th:"โปรเจกต์ / โครงงาน"},
    {jp:"開発",yomi:"かいはつ",th:"การพัฒนา (ระบบ / ซอฟต์แวร์)"},
    {jp:"担当する",yomi:"たんとうする",th:"รับผิดชอบหน้าที่"},
    {jp:"チームワーク",yomi:"ちーむわーく",th:"การทำงานเป็นทีม"},
    {jp:"よろしくお願いいたします",yomi:"よろしくおねがいいたします",th:"ขอความกรุณาด้วย / ขอฝากตัวด้วย (สุภาพ)"}
  ],
  s3_15: [
    {jp:"在籍しております",yomi:"ざいせきしております",th:"กำลังศึกษาอยู่ / สังกัดอยู่ (รูปถ่อมตัวขั้นสูง)"},
    {jp:"取り組んでおります",yomi:"とりくんでおります",th:"กำลังมุ่งมั่นทำ / ทุ่มเทให้กับ..."},
    {jp:"〜と考えております",say:"とかんがえております",yomi:"〜とかんがえております",th:"คิดว่า... / ตั้งใจว่า... (สุภาพกว่า 〜と思います)"},
    {jp:"課題解決力",yomi:"かだいかいけつりょく",th:"ทักษะการแก้ไขปัญหา"},
    {jp:"貢献する",yomi:"こうけんする",th:"สร้างประโยชน์ / อุทิศตนให้องค์กร"},
    {jp:"吸収する",yomi:"きゅうしゅうする",th:"ซึมซับ / เรียนรู้สิ่งใหม่ๆ"},
    {jp:"融合",yomi:"ゆうごう",th:"การหลอมรวม / การผสมผสาน"},
    {jp:"優先順位",yomi:"ゆうせんじゅんい",th:"ลำดับความสำคัญ"},
    {jp:"要件定義",yomi:"ようけんていぎ",th:"การกำหนดความต้องการและขอบเขตระบบ"},
    {jp:"実装",yomi:"じっそう",th:"การพัฒนาและเขียนโค้ดให้ใช้งานได้จริง"},
    {jp:"品質",yomi:"ひんしつ",th:"คุณภาพ"},
    {jp:"効率的",yomi:"こうりつてき",th:"มีประสิทธิภาพ"},
    {jp:"連携する",yomi:"れんけいする",th:"ประสานงานร่วมกัน"},
    {jp:"改善を重ねる",yomi:"かいぜんをかさねる",th:"ปรับปรุงพัฒนาอย่างต่อเนื่อง"},
    {jp:"開発いたしました",yomi:"かいはついたしました",th:"ได้พัฒนาขึ้น (รูปถ่อมตัวขั้นสูง)"}
  ]
};

function getVocabList(){
  const meta = getStageMeta(activeStageId);
  return VOCAB_BANK[meta.vocabKey] || VOCAB_BANK.s1_4;
}

function applyStageTheme(meta){
  document.documentElement.setAttribute("data-step-theme", String(meta.step));
  document.querySelectorAll(".curStepText").forEach(el => el.textContent = meta.lvl);
  document.querySelectorAll(".curStageCode").forEach(el => {
    el.textContent = meta.type === 5 ? `${meta.code} • BOSS` : meta.code;
  });
  document.querySelectorAll(".curCharImg").forEach(img => img.src = meta.img);
}

function enterStage(stageId){
  activeStageId = stageId;
  const meta = getStageMeta(stageId);
  applyStageTheme(meta);

  if(meta.type === 1){
    const list = getVocabList();
    $("#vocabViewTitle").textContent = meta.name;
    document.querySelectorAll(".vocabCountText").forEach(el => el.textContent = list.length);
    renderVocab();
    initVocabQuiz();
    openMainView("viewVocab");
  }
  else if(meta.type === 2){
    $("#result").innerHTML = "";
    $("#tx").value = "";
    secs = 0;
    $("#timer").textContent = "0:00";
    renderLessons();
    show("learn");
    openMainView("viewIntro");
  }
  else if(meta.type === 3){
    $("#qaResult").innerHTML = "";
    $("#qaTx").value = "";
    renderQA();
    openMainView("viewQA");
  }
  else if(meta.type === 4){
    $("#pfResult").innerHTML = "";
    renderPortfolio();
    openMainView("viewPortfolio");
  }
  else if(meta.type === 5){
    startBossStage();
  }
}

function openMainView(viewId){
  stopCurrentAudio();
  ["viewHub", "viewIntro", "viewQA", "viewPortfolio", "viewBoss", "viewVocab", "viewVocabList", "viewFlashcard", "viewCert"].forEach(id => {
    const el = $("#"+id);
    const isTarget = (id === viewId);
    el.classList.toggle("hide", !isTarget);
    if(isTarget) triggerAnim(el, "anim-view");
  });

  const isHubScreen = (viewId === "viewHub");
  $("#backHubBtn").classList.toggle("hide", isHubScreen);

  if(isHubScreen){
    renderMap();
    const curNode = $(`#row-${Math.min(TOTAL_STAGES, unlockedStage)}`);
    if(curNode) setTimeout(() => curNode.scrollIntoView({behavior:"smooth", block:"center"}), 120);
  } else {
    window.scrollTo({top: 0, behavior: "smooth"});
  }
}

$("#backHubBtn").onclick = () => openMainView("viewHub");

const LESSONS_BY_KEY = {
  step1_part1: {
    title: "ภารกิจแนะนำตัว ตอนที่ 1 (ทักทาย • ชื่อ • มหาวิทยาลัย • สิ่งที่เรียน)",
    sub: "ฝึกแนะนำข้อมูลพื้นฐาน 3 ส่วนแรกให้ได้คะแนนรวม 60 คะแนนขึ้นไป",
    simQ: "「それでは、お名前と大学での勉強について教えてください。」",
    simQTh: "ผู้สัมภาษณ์ขอให้แนะนำชื่อ มหาวิทยาลัย และสิ่งที่กำลังเรียนอยู่",
    minSec: 10,
    checks: [
      ["ชื่อ", /申します|です/],
      ["มหาวิทยาลัยและคณะ", /大学|学部|学科|専攻/],
      ["สิ่งที่เรียน", /勉強|デザイン|プログラミング/]
    ],
    items: [
      {t:"1. ทักทายและบอกชื่อ",jp:"はじめまして。カノックワンです。",y:"はじめまして。カノックワンです。",th:"สวัสดี ชื่อกนกวรรณ ค่ะ/ครับ",n:"ระดับ Easy ใช้ 〜です ได้ แต่ถ้าจำ 申します ได้จะสุภาพขึ้น"},
      {t:"2. มหาวิทยาลัยและคณะ",jp:"泰日工業大学の学生です。情報技術学部で勉強しています。",y:"たいにちこうぎょうだいがくのがくせいです。じょうほうぎじゅつがくぶでべんきょうしています。",th:"เป็นนักศึกษาสถาบันเทคโนโลยีไทย-ญี่ปุ่น เรียนอยู่ที่คณะเทคโนโลยีสารสนเทศ",n:"สถานที่ทำกิจกรรม (เรียน) ใช้คำช่วย で"},
      {t:"3. สิ่งที่เรียน",jp:"大学でデザインとプログラミングと日本語を勉強しています。",y:"だいがくででざいんとぷろぐらみんぐとにほんごをべんきょうしています。",th:"ที่มหาวิทยาลัยเรียนการออกแบบ การเขียนโปรแกรม และภาษาญี่ปุ่น",n:"ใช้ と เชื่อมคำนามหลายคำเข้าด้วยกัน"}
    ]
  },
  step1_part2: {
    title: "ภารกิจแนะนำตัว ตอนที่ 2 (จุดแข็ง • ความตั้งใจ • ปิดท้าย)",
    sub: "ฝึกพูดจุดแข็ง ความตั้งใจ และประโยคปิดท้ายให้ได้คะแนนรวม 60 คะแนนขึ้นไป",
    simQ: "「あなたの長所と、日本での目標について教えてください。」",
    simQTh: "ผู้สัมภาษณ์ขอให้เล่าถึงจุดแข็งและเป้าหมายในการไปญี่ปุ่น",
    minSec: 10,
    checks: [
      ["จุดแข็ง", /強み|得意|長所|力を入れ|頑張|真面目/],
      ["ความตั้งใจ", /たい|考えて|活か|努め/],
      ["ปิดท้าย", /よろしくお願い/]
    ],
    items: [
      {t:"4. จุดแข็ง",jp:"私の長所は、真面目なところです。毎日日本語を勉強しています。",y:"わたしのちょうしょは、まじめなところです。まいにちにほんごをべんきょうしています。",th:"ข้อดีของฉันคือเป็นคนตั้งใจจริง ฝึกภาษาญี่ปุ่นทุกวัน",n:"長所 (ちょうしょ) แปลว่า ข้อดี/จุดแข็ง"},
      {t:"5. ความตั้งใจ",jp:"日本でたくさん勉強したいです。",y:"にほんでたくさんべんきょうしたいです。",th:"อยากเรียนรู้หลายๆ อย่างที่ญี่ปุ่น",n:"กริยาตัด ます + たいです แปลว่า อยาก..."},
      {t:"6. ปิดท้าย",jp:"どうぞよろしくお願いします。",y:"どうぞよろしくおねがいします。",th:"ขอฝากตัวด้วยครับ/ค่ะ",n:"ประโยคพื้นฐานสำหรับปิดท้ายการแนะนำตัว"}
    ]
  },
  step2_project: {
    title: "แนะนำตัวพร้อมการนำเสนอโปรเจกต์",
    sub: "แนะนำตัวครบโครงสร้าง พร้อมเล่าถึงโปรเจกต์ที่เคยพัฒนา (เกณฑ์ผ่าน 60+ คะแนน)",
    simQ: "「自己紹介と、大学で作ったプロジェクトについて教えてください。」",
    simQTh: "ผู้สัมภาษณ์ขอให้แนะนำตัวพร้อมเล่าถึงโปรเจกต์ที่ทำในมหาวิทยาลัย",
    minSec: 20,
    checks: [
      ["ชื่อ", /申します|です/],
      ["การศึกษา", /大学|学部|学科|専攻/],
      ["โปรเจกต์/ผลงาน", /プロジェクト|アプリ|システム|作品|開発|制作|デザイン/],
      ["จุดแข็ง", /強み|得意|長所|力を入れ|頑張/],
      ["ความตั้งใจ", /たい|考えて|活か|努め/],
      ["ปิดท้าย", /よろしくお願い/]
    ],
    items: [
      {t:"1. ทักทายและบอกชื่อ",jp:"はじめまして。カノックワンと申します。",y:"はじめまして。カノックワンともうします。",th:"สวัสดี ผม/ดิฉันชื่อ กนกวรรณ ค่ะ",n:"บอกชื่อด้วย 申します (รูปถ่อมตัว) ไม่ใช้ です"},
      {t:"2. มหาวิทยาลัยและคณะ",jp:"泰日工業大学の情報技術学部に在籍しています。",y:"たいにちこうぎょうだいがくのじょうほうぎじゅつがくぶにざいせきしています。",th:"เรียนอยู่ที่สถาบันเทคโนโลยีไทย-ญี่ปุ่น คณะเทคโนโลยีสารสนเทศ",n:"ใช้ 在籍しています แปลว่า กำลังศึกษาอยู่"},
      {t:"3. แนะนำโปรเจกต์ที่ทำ",jp:"大学では、チームで日本語面接を練習するアプリを開発し、私はデザインを担当しました。",y:"だいがくでは、チームでにほんごめんせつをれんしゅうするアプリをかいはつし、わたしはデザインをたんとうしました。",th:"ที่มหาวิทยาลัยได้พัฒนาแอปฝึกซ้อมสัมภาษณ์ภาษาญี่ปุ่นเป็นทีม โดยรับผิดชอบด้านการออกแบบ",n:"บอกชื่อโปรเจกต์และบทบาทหน้าที่ (〜を担当しました)"},
      {t:"4. จุดแข็งจากโปรเจกต์",jp:"私の強みは、最後までやり遂げる粘り強さです。メンバーと協力して期限内に完成させました。",y:"わたしのつよみは、さいごまでやりとげるねばりづよさです。メンバーときょうりょくしてきげんないにかんせいさせました。",th:"จุดแข็งคือความอดทนทำจนสำเร็จ ร่วมมือกับสมาชิกจนทำโปรเจกต์เสร็จทันกำหนด",n:"เชื่อมโยงจุดแข็งเข้ากับประสบการณ์ทำโปรเจกต์จริง"},
      {t:"5. ความตั้งใจ",jp:"インターンシップでは、日本の仕事の進め方を積極的に学びたいと考えております。",y:"インターンシップでは、にほんのしごとのすすめかたをせっきょくてきにまなびたいとかんがえております。",th:"ในการฝึกงาน ตั้งใจเรียนรู้วิธีทำงานแบบญี่ปุ่นอย่างกระตือรือร้น",n:"〜たいと考えております สุภาพกว่า 〜たいです"},
      {t:"6. ปิดท้าย",jp:"どうぞよろしくお願いいたします。",y:"どうぞよろしくおねがいいたします。",th:"ขอฝากตัวด้วยครับ/ค่ะ",n:"ปิดด้วยการโค้งและพูดช้าๆ ชัดๆ"}
    ]
  },
  step3_academic: {
    title: "แนะนำตัวเชิงวิชาการแบบมืออาชีพ (Keigo)",
    sub: "ใช้ภาษาสุภาพขั้นสูง (Keigo) แนะนำตัวและงานวิจัย/โปรเจกต์ (เกณฑ์ผ่าน 60+ คะแนน)",
    simQ: "「それでは、自己紹介と研究・開発テーマについてお話しください。」",
    simQTh: "ผู้สัมภาษณ์ขอให้แนะนำตัวและอธิบายหัวข้องานวิจัยหรือการพัฒนา",
    minSec: 25,
    checks: [
      ["ชื่อ (Keigo)", /申します/],
      ["การศึกษา", /大学|学部|学科|専攻/],
      ["งานวิจัย/โปรเจกต์", /プロジェクト|アプリ|システム|研究|開発|制作|取り組/],
      ["จุดแข็ง", /強み|得意|長所|課題解決|力を入れ/],
      ["ความตั้งใจ", /たい|考えて|活か|努め|貢献/],
      ["ปิดท้าย", /よろしくお願い/]
    ],
    items: [
      {t:"1. ทักทายและบอกชื่อ (Keigo)",jp:"本日はお忙しい中、お時間をいただきありがとうございます。カノックワンと申します。",y:"ほんじつはおいそがしいなか、おじかんをいただきありがとうございます。カノックワンともうします。",th:"ขอบคุณที่สละเวลาอันมีค่าในวันนี้ ดิฉัน/ผมชื่อ กนกวรรณ ครับ/ค่ะ",n:"เพิ่มคำขอบคุณผู้สัมภาษณ์ก่อนบอกชื่อ แสดงความเป็นมืออาชีพ"},
      {t:"2. มหาวิทยาลัยและคณะ",jp:"現在、泰日工業大学の情報技術学部に在籍しております。",y:"げんざい、たいにちこうぎょうだいがくのじょうほうぎじゅつがくぶにざいせきしております。",th:"ปัจจุบันกำลังศึกษาอยู่ที่คณะเทคโนโลยีสารสนเทศ สถาบันเทคโนโลยีไทย-ญี่ปุ่น",n:"ใช้ 在籍しております (รูปถ่อมตัว) แทน しています"},
      {t:"3. หัวข้องานวิจัยและโปรเจกต์",jp:"大学では、デジタルクリエイティブとプログラミングを融合させたシステム開発に取り組んでおります。",y:"だいがくでは、でじたるくりえいてぃぶとぷろぐらみんぐをゆうごうさせたシステムかいはつにとりくんでおります。",th:"ที่มหาวิทยาลัยมุ่งมั่นพัฒนาระบบที่ผสมผสานงานดิจิทัลและการเขียนโปรแกรมเข้าด้วยกัน",n:"ใช้คำศัพท์เชิงวิชาการ 融合 (หลอมรวม) และ 取り組んでおります"},
      {t:"4. จุดแข็งเชิงการแก้ปัญหา",jp:"私の強みは課題解決力です。チーム開発で意見が分かれた際も、双方の視点を取り入れて高品質なアプリを完成させました。",y:"わたしのつよみはかだいかいけつりょくです。チームかいはつでいけんがわれたさいも、そうほうのしてんをとりいれてこうひんしつなアプリをかんせいさせました。",th:"จุดแข็งคือทักษะการแก้ปัญหา แม้ตอนพัฒนาเป็นทีมจะมีความเห็นต่าง ก็รับฟังทั้งสองฝ่ายจนสร้างแอปคุณภาพสูงเสร็จทันกำหนด",n:"อธิบายสถานการณ์ อุปสรรค และผลลัพธ์อย่างเป็นเหตุเป็นผล"},
      {t:"5. ความตั้งใจสร้างประโยชน์",jp:"御社でのインターンシップを通じて、日本の開発現場のワークフローを吸収し、貢献できるよう努めてまいります。",y:"おんしゃでのインターンシップをつうじて、にほんのかいはつげんばのわーくふろーをきゅうしゅうし、こうけんできるようつとめてまいります。",th:"ผ่านการฝึกงานกับบริษัทของท่าน ตั้งใจจะเรียนรู้กระบวนการทำงานจริงและมุ่งมั่นสร้างประโยชน์ให้องค์กรครับ/ค่ะ",n:"ใช้ 御社 และ 〜てまいります เพื่อแสดงความมุ่งมั่นระดับทางการ"},
      {t:"6. ปิดท้าย",jp:"本日はどうぞよろしくお願いいたします。",y:"ほんじつはどうぞよろしくおねがいいたします。",th:"วันนี้ขอฝากเนื้อฝากตัวด้วยครับ/ค่ะ",n:"น้ำเสียงมั่นใจ ชัดถ้อยชัดคำ"}
    ]
  }
};

function getCurrentLessonPack(){
  const meta = getStageMeta(activeStageId);
  return LESSONS_BY_KEY[meta.introKey] || LESSONS_BY_KEY.step1_part1;
}

const QA_BANK = {
  step2: {
    title: "ตอบคำถามการทำงานพื้นฐาน",
    sub: "ฝึกตอบคำถามเกี่ยวกับเหตุผลในการฝึกงาน จุดอ่อน และการทำงานร่วมกับผู้อื่น",
    questions: [
      {
        qTitle: "คำถามที่ 1: ทำไมถึงอยากไปฝึกงานที่ประเทศญี่ปุ่น?",
        qJp: "なぜ日本でインターンシップをしたいのですか。",
        qYomi: "なぜにほんでインターンシップをしたいのですか。",
        qTh: "ทำไมถึงอยากฝึกงานที่ประเทศญี่ปุ่นครับ/ค่ะ?",
        ans: {
          jp: "日本の高い技術力とチームワークを現場で学びたいからです。大学で培ったスキルを活かして貢献したいと考えております。",
          y: "にほんのたかいぎじゅつりょくとチームワークをげんばでまなびたいからです。だいがくでつちかったスキルをいかしてこうけんしたいとかんがえております。",
          th: "เพราะอยากเรียนรู้เทคโนโลยีระดับสูงและการทำงานเป็นทีมในสถานที่จริง และตั้งใจนำทักษะจากมหาวิทยาลัยมาใช้ให้เกิดประโยชน์",
          n: "ตอบเหตุผลด้วย 〜からです และใช้ 〜を活かして (นำ...มาใช้ให้เกิดประโยชน์)"
        }
      },
      {
        qTitle: "คำถามที่ 2: จุดอ่อนหรือสิ่งที่กำลังปรับปรุงคืออะไร?",
        qJp: "あなたの弱みは何ですか。",
        qYomi: "あなたのよわみはなんですか。",
        qTh: "จุดอ่อนของคุณคืออะไรครับ/ค่ะ?",
        ans: {
          jp: "細部にこだわりすぎて時間がかかることです。現在は優先順位をつけて作業するよう心がけております。",
          y: "さいぶにこだわりすぎてじかんがかかることです。げんざいはゆうせんじゅんいをつけてさぎょうするようこころがけております。",
          th: "คือการใส่ใจรายละเอียดมากเกินไปจนใช้เวลานาน ปัจจุบันจึงพยายามจัดลำดับความสำคัญในการทำงานอยู่เสมอ",
          n: "บอกจุดอ่อนแล้วตามด้วยวิธีแก้ไขด้วย 〜よう心がけております"
        }
      },
      {
        qTitle: "คำถามที่ 3: เวลาทำงานร่วมกับคนอื่น คุณให้ความสำคัญกับเรื่องอะไร?",
        qJp: "チームで働くとき、何を一番大切にしていますか。",
        qYomi: "チームではたらくとき、なにをいちばんたいせつにしていますか。",
        qTh: "เวลาทำงานเป็นทีม คุณให้ความสำคัญกับอะไรมากที่สุดครับ/ค่ะ?",
        ans: {
          jp: "こまめなコミュニケーションと情報共有です。進捗を早めに報告することで、チーム全体のミスを防いでおります。",
          y: "こまめなコミュニケーションとじょうほうきょうゆうです。しんちょくをはやめにほうこくすることで、チームぜんたいのミスをふせいでおります。",
          th: "คือการสื่อสารและแบ่งปันข้อมูลอย่างสม่ำเสมอ การรายงานความคืบหน้าตั้งแต่เนิ่นๆ ช่วยป้องกันข้อผิดพลาดของทั้งทีมครับ/ค่ะ",
          n: "報連相 (ほうれんそう: รายงาน ติดต่อ ปรึกษา) เป็นหัวใจสำคัญของการทำงานในญี่ปุ่น"
        }
      }
    ]
  },
  step3: {
    title: "ตอบคำถามเชิงวิชาการและโปรเจกต์",
    sub: "ฝึกตอบคำถามเชิงลึกด้านเทคนิค การแก้ปัญหาในโปรเจกต์ และการประยุกต์ใช้องค์ความรู้",
    questions: [
      {
        qTitle: "คำถามที่ 1: ในโปรเจกต์ที่ทำ ได้นำความรู้เชิงวิชาการมาประยุกต์ใช้อย่างไร?",
        qJp: "これまでのプロジェクトでは、大学で学んだ専門知識をどのように応用しましたか。",
        qYomi: "これまでのぷろじぇくとでは、だいがくでまなんだせんもんちしきをどのようにおうようしましたか。",
        qTh: "ในโปรเจกต์ที่ผ่านมา ได้นำความรู้เฉพาะทางที่เรียนในมหาวิทยาลัยมาประยุกต์ใช้อย่างไรบ้างครับ/ค่ะ?",
        ans: {
          jp: "UI/UXデザインの理論とプログラミング技術を組み合わせ、ユーザーが直感的に操作できる画面設計とシステム実装を行いました。",
          y: "UI/UXデザインのりろんとぷろぐらみんぐぎじゅつをくみあわせ、ゆーざーがちょっかんてきにそうさできるがめんせっけいとシステムじっそうをおこないました。",
          th: "ได้ผสมผสานทฤษฎีการออกแบบ UI/UX เข้ากับทักษะการเขียนโปรแกรม เพื่อออกแบบหน้าจอและพัฒนาระบบที่ผู้ใช้ใช้งานได้ทันทีครับ/ค่ะ",
          n: "เชื่อมโยงทฤษฎีที่เรียนเข้ากับการลงมือพัฒนาจริง (設計と実装)"
        }
      },
      {
        qTitle: "คำถามที่ 2: ตอนพัฒนาโปรเจกต์ เจอปัญหาทางเทคนิคอะไรและแก้ไขอย่างไร?",
        qJp: "プロジェクトの開発中に直面した技術的な課題と、その解決方法を教えてください。",
        qYomi: "ぷろじぇくとのかいはつちゅうにちょくめんしたぎじゅつてきなかだいと、そのかいけつほうほうをおしえてください。",
        qTh: "ระหว่างพัฒนาโปรเจกต์ เคยเผชิญปัญหาทางเทคนิคอะไร และมีวิธีการแก้ไขอย่างไรครับ/ค่ะ?",
        ans: {
          jp: "処理速度の低下が課題でしたが、原因を分析してデータ構造を最適化し、チームメンバーと検証を重ねることで解決いたしました。",
          y: "しょりそくどのていかがかだいでしたが、げんいんをぶんせきしてでーたこうぞうをさいてきかし、チームメンバーとけんしょうをかさねることでかいけついたしました。",
          th: "เคยเจอปัญหาความเร็วในการประมวลผลลดลง จึงวิเคราะห์สาเหตุ ปรับโครงสร้างข้อมูลให้เหมาะสม และทดสอบร่วมกับทีมจนแก้ไขได้สำเร็จครับ/ค่ะ",
          n: "ใช้โครงสร้าง ปัญหา (課題) → การวิเคราะห์ (分析) → ผลลัพธ์ (解決いたしました)"
        }
      },
      {
        qTitle: "คำถามที่ 3: อยากนำทักษะด้านโปรเจกต์และการวิจัยมาต่อยอดในบริษัทอย่างไร?",
        qJp: "これまでの研究や制作経験を、御社の業務にどのように活かしたいと考えていますか。",
        qYomi: "これまでのけんきゅうやせいさくけいけんを、おんしゃのぎょうむにどのようにいかしたいとかんがえていますか。",
        qTh: "ต้องการนำประสบการณ์วิจัยและการสร้างสรรค์ผลงานที่ผ่านมา มาใช้ประโยชน์กับงานของบริษัทเราอย่างไรครับ/ค่ะ?",
        ans: {
          jp: "企画から実装まで一貫して取り組んだ経験を活かし、技術とデザインの双方の視点から使いやすいサービス開発に貢献したいと考えております。",
          y: "きかくからじっそうまでいっかんしてとりくんだけいけんをいかし、ぎじゅつとデザインのそうほうのしてんからつかいやすいさーびすかいはつにこうけんしたいとかんがえております。",
          th: "ตั้งใจนำประสบการณ์ที่ทำตั้งแต่การวางแผนจนถึงพัฒนาจริง มาช่วยพัฒนาบริการที่ใช้งานง่ายทั้งในมุมมองด้านเทคนิคและการออกแบบครับ/ค่ะ",
          n: "ปิดท้ายด้วย 貢献したいと考えております เพื่อแสดงความมุ่งมั่น"
        }
      }
    ]
  }
};

function getCurrentQAPack(){
  const meta = getStageMeta(activeStageId);
  return QA_BANK[meta.qaKey] || QA_BANK.step2;
}

const esc = s => s.replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

function setTalkingAnim(active){
  document.querySelectorAll(".ai-char-pic").forEach(img => img.classList.toggle("is-talking", active));
  document.querySelectorAll(".live2d-stage").forEach(st => st.classList.toggle("is-speaking", active));
}

/* =========================================================
   ระบบเสียงพูดเชื่อมต่อ FastAPI (/api/tts) + ระบบเสียงแยกชาย/หญิงอัตโนมัติ
   - Easy (step === 1) = เสียงผู้หญิง Nanami
   - Medium & Hard (step >= 2) = เสียงผู้ชาย Keita (หรือเสียงผู้ชาย/โทนทุ้มในเบราว์เซอร์)
   ========================================================= */
let currentAudio = null;
function stopCurrentAudio(){
  if(currentAudio){
    currentAudio.pause();
    currentAudio = null;
  }
  if(window.speechSynthesis) speechSynthesis.cancel();
  setTalkingAnim(false);
}

// โหลดรายการเสียงของเบราว์เซอร์ล่วงหน้า (รองรับ Chrome / Safari / Edge)
if(window.speechSynthesis){
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function speakWithBrowserVoice(text, rate, isMale, isHard){
  if(!window.speechSynthesis){
    setTalkingAnim(false);
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = rate;

  const voices = window.speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().includes("ja"));

  if(isMale){
    // ค้นหาเสียงผู้ชายญี่ปุ่นที่ติดตั้งอยู่ในเครื่อง (Keita, Ichiro, Otoya, Hattori, Takumi)
    const maleVoice = voices.find(v => /keita|ichiro|otoya|hattori|takumi|male/i.test(v.name));
    if(maleVoice){
      u.voice = maleVoice;
      u.pitch = isHard ? 0.94 : 1.0;
    } else {
      // หากเบราว์เซอร์มีแต่เสียงผู้หญิง ให้ดัดโทนเสียงทุ้มต่ำเป็นเสียงผู้ชายอย่างชัดเจน
      if(voices.length > 0) u.voice = voices[0];
      u.pitch = isHard ? 0.68 : 0.74;
      u.rate = Math.max(0.6, rate * 0.95);
    }
  } else {
    // เสียงผู้หญิงสำหรับด่าน Easy
    const femaleVoice = voices.find(v => /nanami|haruka|ayumi|kyoko|o-ren|female/i.test(v.name));
    if(femaleVoice) u.voice = femaleVoice;
    else if(voices.length > 0) u.voice = voices[0];
    u.pitch = 1.06;
  }

  u.onstart = () => setTalkingAnim(true);
  u.onend = () => setTalkingAnim(false);
  u.onerror = () => setTalkingAnim(false);
  window.speechSynthesis.speak(u);
}

async function speak(text, rate = 1.0){
  stopCurrentAudio();
  const meta = getStageMeta(activeStageId);
  const isMale = meta.step >= 2; // ด่าน Medium (2) และ Hard (3) เป็นเสียงผู้ชาย
  const isHard = meta.step === 3;
  const ratePercent = rate < 0.8 ? "-25%" : rate < 1.0 ? "-8%" : "+0%";

  try {
    setTalkingAnim(true);
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text,
        step: meta.step,
        rate: ratePercent
      })
    });

    // หากเซิร์ฟเวอร์ตอบ 204 (Cloud โดนบล็อก) หรือไม่ใช่ 200 ให้สลับใช้เสียงแยกชาย/หญิงของเบราว์เซอร์ทันที
    if(res.status !== 200){
      speakWithBrowserVoice(text, rate, isMale, isHard);
      return;
    }

    const blob = await res.blob();
    if(!blob || blob.size === 0){
      speakWithBrowserVoice(text, rate, isMale, isHard);
      return;
    }

    const audioUrl = URL.createObjectURL(blob);
    const audio = new Audio(audioUrl);
    currentAudio = audio;

    audio.onended = () => {
      setTalkingAnim(false);
      URL.revokeObjectURL(audioUrl);
      currentAudio = null;
    };
    audio.onerror = () => {
      URL.revokeObjectURL(audioUrl);
      currentAudio = null;
      speakWithBrowserVoice(text, rate, isMale, isHard);
    };
    await audio.play();
  } catch(err) {
    console.warn("สลับใช้เสียงของเบราว์เซอร์:", err);
    speakWithBrowserVoice(text, rate, isMale, isHard);
  }
}

/* =========================================================
   โหมดแนะนำตัว
   ========================================================= */
$("#aiListenBtn").onclick = () => speak("こんにちは！面接の練習を始めましょう。まずはお手本を見ますか？それとも、すぐに面接を始めますか？", 0.95);
$("#toggleIntroThBtn").onclick = () => $("#aiIntroTh").classList.toggle("hide");
$("#toggleSimThBtn").onclick = () => $("#simQTh").classList.toggle("hide");

document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.tab));
function show(id){
  document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===id));
  ["learn","shadow","sim"].forEach(s=>{
    const el = $("#"+s);
    const isTarget = (s === id);
    el.classList.toggle("hide", !isTarget);
    if(isTarget) triggerAnim(el, "anim-view");
  });
}

function renderLessons(){
  const meta = getStageMeta(activeStageId);
  const pack = getCurrentLessonPack();
  $("#introViewTitle").textContent = pack.title;
  $("#introViewSub").textContent = pack.sub;
  $("#simQJp").textContent = pack.simQ;
  $("#simQTh").textContent = pack.simQTh;

  $("#lessonList").innerHTML = pack.items.map((l,i)=>`<div class="card">
  <div class="live2d-stage compact" data-l2d-slot="lesson-${i}">
    <canvas class="live2d-canvas" id="l2dLesson-${i}"></canvas>
    <div class="live2d-placeholder">
      <span class="live2d-badge">✨ พื้นที่ตัวละคร Live2D (${meta.lvl})</span>
      <span>Live2D Character Stage (16:9)</span>
    </div>
  </div>
  <strong>${l.t}</strong>
  <p class="jp" style="margin-top:8px">${l.jp}</p><p class="yomi">${l.y}</p><p class="th">${l.th}</p><p class="note">${l.n}</p>
  <div class="row"><button class="btn" data-p="${i}">🔊 ฟัง</button><button class="btn" data-s="${i}">🐢 ฟังช้า</button><button class="btn main" data-sh="${i}">ฝึกพูดตาม →</button></div></div>`).join("");

  $("#pick").innerHTML = pack.items.map((l,i)=>`<option value="${i}">${l.t}</option>`).join("");
  fillShadow();
}

$("#playAllSample").onclick = () => {
  const fullText = getCurrentLessonPack().items.map(x=>x.jp).join(" ");
  speak(fullText, 0.95);
};

$("#lessonList").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  const list = getCurrentLessonPack().items;
  if(d.p)speak(list[d.p].jp,1);
  if(d.s)speak(list[d.s].jp,.65);
  if(d.sh){$("#pick").value=d.sh;fillShadow();show("shadow")}
};

function fillShadow(){
  const list = getCurrentLessonPack().items;
  const l=list[$("#pick").value] || list[0];
  $("#sTarget").textContent=l.jp;$("#sYomi").textContent=l.y;$("#sOut").innerHTML="";
}
$("#pick").onchange=()=>{ fillShadow(); triggerAnim($("#sTarget"), "anim-pop"); };
$("#sPlay").onclick=()=>speak(getCurrentLessonPack().items[$("#pick").value].jp,1);
$("#sSlow").onclick=()=>speak(getCurrentLessonPack().items[$("#pick").value].jp,.65);

const norm=s=>s.replace(/[\s、。，．！？!?,.・「」]/g,"");
function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;
for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
let sRec=null;
$("#sRec").onclick=()=>{
if(!SR){$("#sMsg").textContent="เบราว์เซอร์นี้ไม่รองรับการรับเสียง ลองใช้ Chrome หรือ Edge";return}
if(sRec){sRec.stop();return}
stopCurrentAudio();
const r=sRec=new SR();r.lang="ja-JP";r.interimResults=false;let got="";
r.onresult=e=>{got=Array.from(e.results).map(x=>x[0].transcript).join("")};
r.onerror=e=>{$("#sMsg").textContent="เกิดข้อผิดพลาด: "+e.error+" (ตรวจสอบสิทธิ์ใช้ไมโครโฟน)"};
r.onend=()=>{sRec=null;$("#sRec").textContent="🎤 อัดเสียงพูดตาม";$("#sRec").classList.remove("recording");$("#sMsg").textContent="";
if(!got){$("#sOut").innerHTML='<p class="msg">ไม่ได้ยินเสียง ลองพูดใหม่ให้ดังขึ้น</p>';return}
const t=norm(getCurrentLessonPack().items[$("#pick").value].jp),s=norm(got),cer=lev(t,s)/t.length,bad=findBad(got),sim=bad.length?0:Math.max(0,Math.round((1-cer)*100));
const c=sim>=85?"ok":sim>=60?"warn":"bad";
if(bad.length) playSfx("bad");
$("#sOut").innerHTML=`${bad.length?alertBox(bad):""}<p class="th">ความคล้ายกับต้นแบบ <span class="big ${c}">${sim}%</span></p><p class="jp">${esc(got)}</p>
<p class="note">${bad.length?"ระบบให้ 0% เมื่อพบคำไม่เหมาะสม":sim>=85?"ยอดเยี่ยม พูดตรงกับต้นแบบมาก":sim>=60?"ใกล้เคียงแล้ว ลองฟังแบบช้าแล้วพูดตามอีกครั้ง":"ยังต่างจากต้นแบบพอสมควร ลองฟังแบบช้าและพูดทีละท่อน"}</p>`;
triggerAnim($("#sOut"), "anim-pop");};
$("#sRec").textContent="⏹ หยุดอัด";$("#sRec").classList.add("recording");$("#sMsg").textContent="กำลังฟัง… พูดตามได้เลย";r.start()};

let mr=null,t0=0,tick=null,secs=0,base="";
const fmt=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
$("#qPlay").onclick=()=>speak(getCurrentLessonPack().simQ.replace(/[「」]/g,""),.95);
$("#mClear").onclick=()=>{$("#tx").value="";$("#result").innerHTML="";secs=0;$("#timer").textContent="0:00"};
$("#mRec").onclick=()=>{
if(!SR){$("#mMsg").textContent="เบราว์เซอร์นี้ไม่รับเสียง พิมพ์ข้อความแล้วกดตรวจได้ (เวลาจะไม่ถูกวัด)";return}
if(mr){mr.stop();return}
stopCurrentAudio();
const r=mr=new SR();r.lang="ja-JP";r.continuous=true;r.interimResults=true;base=$("#tx").value;
r.onresult=e=>{let f="",i="";for(const x of e.results){(x.isFinal?(f+=x[0].transcript):(i+=x[0].transcript))}$("#tx").value=base+f+i};
r.onerror=e=>{$("#mMsg").textContent="เกิดข้อผิดพลาด: "+e.error+" (ตรวจสอบสิทธิ์ใช้ไมโครโฟน)"};
r.onend=()=>{clearInterval(tick);secs=(Date.now()-t0)/1000;mr=null;$("#mRec").textContent="🎤 เริ่มพูด";$("#mRec").classList.remove("recording");$("#simWave").classList.add("hide");$("#mMsg").textContent="หยุดอัดแล้ว กด “✓ ตรวจผล” ได้เลย"};
t0=Date.now();tick=setInterval(()=>$("#timer").textContent=fmt((Date.now()-t0)/1000),250);
$("#mRec").textContent="⏹ หยุดพูด";$("#mRec").classList.add("recording");$("#simWave").classList.remove("hide");$("#mMsg").textContent="กำลังฟัง… แนะนำตัวได้เลย";r.start()};
$("#check").onclick=()=>{if(mr)mr.stop();const t=$("#tx").value.trim();
if(!t){$("#mMsg").textContent="ยังไม่มีข้อความให้ตรวจ";return}analyze(t,secs)};

/* =========================================================
   โหมดตอบคำถามสัมภาษณ์
   ========================================================= */
function renderQA(){
  const pack = getCurrentQAPack();
  $("#qaViewTitle").textContent = pack.title;
  $("#qaViewSub").textContent = pack.sub;
  $("#qaPick").innerHTML = pack.questions.map((item, i) => `<option value="${i}">${item.qTitle}</option>`).join("");
  fillQAItem();
}

function fillQAItem(){
  const pack = getCurrentQAPack();
  const idx = $("#qaPick").value || 0;
  const item = pack.questions[idx] || pack.questions[0];
  const ans = item.ans;
  $("#qaQJp").textContent = item.qJp;
  $("#qaQYomi").textContent = item.qYomi;
  $("#qaQTh").textContent = item.qTh;
  $("#qaAJp").textContent = ans.jp;
  $("#qaAYomi").textContent = ans.y;
  $("#qaATh").textContent = ans.th;
  $("#qaANote").textContent = ans.n;
}

$("#qaPick").onchange = () => { fillQAItem(); $("#qaResult").innerHTML = ""; triggerAnim($("#qaQJp"), "anim-pop"); };
$("#qaListenQ").onclick = () => {
  const item = getCurrentQAPack().questions[$("#qaPick").value || 0];
  speak(item.qJp, 0.95);
};
$("#qaToggleQTh").onclick = () => $("#qaQTh").classList.toggle("hide");
$("#qaToggleHint").onclick = () => {
  const box = $("#qaHintBox");
  box.classList.toggle("hide");
  if(!box.classList.contains("hide")) triggerAnim(box, "anim-pop");
};
$("#qaListenA").onclick = () => {
  const item = getCurrentQAPack().questions[$("#qaPick").value || 0];
  speak(item.ans.jp, 1);
};
$("#qaListenASlow").onclick = () => {
  const item = getCurrentQAPack().questions[$("#qaPick").value || 0];
  speak(item.ans.jp, 0.65);
};

let qaRec = null;
$("#qaRecBtn").onclick = () => {
  if(!SR){$("#qaMsg").textContent="• พิมพ์คำตอบแทนได้";return}
  if(qaRec){qaRec.stop();return}
  stopCurrentAudio();
  const r = qaRec = new SR(); r.lang = "ja-JP"; r.continuous = true; r.interimResults = true;
  const startVal = $("#qaTx").value;
  r.onresult = e => {
    let f="", i="";
    for(const x of e.results){ (x.isFinal ? (f+=x[0].transcript) : (i+=x[0].transcript)); }
    $("#qaTx").value = startVal + f + i;
  };
  r.onerror = e => {$("#qaMsg").textContent = "• ผิดพลาด: " + e.error};
  r.onend = () => { qaRec = null; $("#qaRecBtn").textContent = "🎤 อัดเสียงตอบ"; $("#qaRecBtn").classList.remove("recording"); $("#qaWave").classList.add("hide"); $("#qaMsg").textContent = ""; };
  $("#qaRecBtn").textContent = "⏹ หยุดอัด"; $("#qaRecBtn").classList.add("recording"); $("#qaWave").classList.remove("hide"); $("#qaMsg").textContent = "• กำลังฟัง…";
  r.start();
};

$("#qaClearBtn").onclick = () => { $("#qaTx").value = ""; $("#qaResult").innerHTML = ""; $("#qaMsg").textContent = ""; };
$("#qaCheckBtn").onclick = () => {
  if(qaRec) qaRec.stop();
  const ansText = $("#qaTx").value.trim();
  if(!ansText){ $("#qaMsg").textContent = "• กรุณาตอบก่อนกดตรวจ"; return; }
  const bad = findBad(ansText);
  if(bad.length){
    playSfx("bad");
    $("#qaResult").innerHTML = alertBox(bad);
    triggerAnim($("#qaResult"), "anim-pop");
    return;
  }
  const tips = [];
  let qaScore = 80;
  if(/貴社/.test(ansText)){ qaScore -= 15; tips.push(["warn", "คำศัพท์", "ตอนพูดสัมภาษณ์ควรใช้ 御社 (おんしゃ) แทน 貴社"]); }
  if(/御社/.test(ansText)){ qaScore += 10; tips.push(["ok", "คำศัพท์", "ใช้ 御社 ถูกต้องเหมาะสม"]); }
  if(CASUAL.test(ansText)){ qaScore -= 30; tips.push(["bad", "ความสุภาพ", "พบคำลงท้ายแบบไม่เป็นทางการ ควรใช้รูป です/ます หรือ ております"]); }
  if(/ております|考えております|いたしました|心がけております/.test(ansText)){ qaScore += 15; tips.push(["ok", "Keigo", "ใช้รูปถ่อมตัวได้สุภาพมาก"]); }
  if(!tips.length) tips.push(["ok", "ภาพรวม", "ไม่พบคำไม่สุภาพหรือคำต้องห้าม ผ่านเกณฑ์ด่านนี้เรียบร้อย"]);

  qaScore = Math.max(0, Math.min(100, qaScore));
  $("#qaResult").innerHTML = tips.map(([c,t,m])=>`<div class="find ${c}" style="margin:6px 0"><p style="font-size:.88rem"><span class="pill">${t}</span>${esc(m)}</p></div>`).join("");
  triggerAnim($("#qaResult"), "anim-pop");

  if(!CASUAL.test(ansText)){
    completeStage(activeStageId, qaScore);
  }
};

/* =========================================================
   ส่งไฟล์ PDF ไปให้ Python FastAPI วิเคราะห์ (/api/analyze-pdf)
   ========================================================= */
let pfStagePhase = "upload";
let pfQuestionIdx = 0;
let pfAnswers = [];
let pfQuestionScores = [];

async function uploadPdfToBackend(file){
  if(!file) throw new Error("ไม่พบไฟล์");
  if(!file.name.toLowerCase().endsWith(".pdf")){
    throw new Error("กรุณาเลือกไฟล์ .pdf เท่านั้น");
  }
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/analyze-pdf", {
    method: "POST",
    body: formData
  });

  if(!res.ok){
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "อ่านไฟล์ PDF ไม่สำเร็จ");
  }
  return await res.json();
}

async function handlePortfolioPdfFile(file){
  if(!file) return;
  $("#pfUploadBtn").classList.add("hide");
  $("#pfPdfSummaryBox").classList.add("hide");
  $("#pfStepPitch").classList.add("hide");
  $("#pfStepQuestion").classList.add("hide");
  $("#pfDock").classList.add("hide");
  $("#pfPdfStatus").classList.remove("hide");
  $("#pfPdfStatus").innerHTML = `⏳ กำลังประมวลผลไฟล์ <strong>${esc(file.name)}</strong> ด้วย Python...`;

  try{
    const analysis = await uploadPdfToBackend(file);
    savePortfolioAnalysis(analysis);
    pfStagePhase = "pitch";
    pfQuestionIdx = 0;
    pfAnswers = [];
    pfQuestionScores = [];

    $("#pfPdfStatus").classList.add("hide");
    $("#pfPitchTx").value = "";
    $("#pfTx").value = "";
    $("#pfResult").innerHTML = "";

    renderPortfolio();
    triggerAnim($("#pfPdfSummaryBox"), "anim-pop");
    playSfx("pop");
    speak("ポートフォリオの作品について紹介してください。", 0.95);
  } catch(err){
    $("#pfPdfStatus").innerHTML = `<span class="bad">❌ ${esc(err.message || "อ่านไฟล์ไม่ได้")}</span>`;
    $("#pfUploadBtn").classList.remove("hide");
    playSfx("bad");
  }
}

$("#pfUploadBtn").onclick = () => $("#pfPdfInput").click();
$("#pfChangePdfBtn").onclick = () => {
  if(pfRec) pfRec.stop();
  $("#pfPdfInput").value = "";
  $("#pfPdfInput").click();
};
$("#pfPdfInput").onchange = e => handlePortfolioPdfFile(e.target.files[0]);

function restartPortfolioQuestions(){
  if(!uploadedPdfAnalysis) return;
  pfStagePhase = "question";
  pfQuestionIdx = 0;
  pfAnswers = [];
  pfQuestionScores = [];
  $("#pfTx").value = "";
  $("#pfResult").innerHTML = "";
  $("#pfHintBox").classList.add("hide");
  $("#pfQTh").classList.add("hide");
  renderPortfolio();
  triggerAnim($("#pfStepQuestion"), "anim-pop");
  speak(uploadedPdfAnalysis.questions[0].qJp, 0.95);
}

function renderPortfolio(){
  const meta = getStageMeta(activeStageId);
  $("#pfViewTitle").textContent = meta.name;
  $("#pfViewSub").textContent = meta.sub + " (เกณฑ์ผ่าน 60+ คะแนน)";
  const stepKey = String(meta.step === 3 ? 3 : 2);

  if(!uploadedPdfAnalysis){
    pfStagePhase = "upload";
    $("#pfUploadBtn").classList.remove("hide");
    $("#pfPdfSummaryBox").classList.add("hide");
    $("#pfStepPitch").classList.add("hide");
    $("#pfStepQuestion").classList.add("hide");
    $("#pfDock").classList.add("hide");
    return;
  }

  $("#pfUploadBtn").classList.add("hide");
  $("#pfPdfSummaryBox").classList.remove("hide");
  $("#pfPdfFileName").textContent = `📄 ${uploadedPdfAnalysis.fileName}`;
  $("#pfPdfPageBadge").textContent = `${uploadedPdfAnalysis.numPages} หน้า`;
  $("#pfPdfDetectedTags").innerHTML = uploadedPdfAnalysis.detectedLabels.map(t => `<span class="pf-tag">${esc(t)}</span>`).join("");
  $("#pfDock").classList.remove("hide");

  const ps = uploadedPdfAnalysis.pitchSamples[stepKey];
  $("#pfPitchSampleJp").textContent = ps.jp;
  $("#pfPitchSampleYomi").textContent = ps.y;
  $("#pfPitchSampleTh").textContent = ps.th;

  const qTotal = uploadedPdfAnalysis.questions.length;
  const safeIdx = Math.min(pfQuestionIdx, qTotal - 1);
  const curQ = uploadedPdfAnalysis.questions[safeIdx];
  const ans = curQ.ans[stepKey];

  $("#pfQuestionBadge").textContent = `ขั้นที่ 2 • คำถามที่ ${safeIdx + 1} / ${qTotal} (${curQ.topic})`;
  $("#pfQJp").textContent = curQ.qJp;
  $("#pfQYomi").textContent = curQ.qYomi;
  $("#pfQTh").textContent = curQ.qTh;
  $("#pfAJp").textContent = ans.jp;
  $("#pfAYomi").textContent = ans.y;
  $("#pfATh").textContent = ans.th;

  if(pfStagePhase === "pitch"){
    $("#pfStepPitch").classList.remove("hide");
    $("#pfStepQuestion").classList.add("hide");
    $("#pfRecBtn").textContent = "🎤 พูดนำเสนอ";
    $("#pfActionBtn").textContent = "พูดเสร็จแล้ว →";
  } else {
    $("#pfStepPitch").classList.add("hide");
    $("#pfStepQuestion").classList.remove("hide");
    $("#pfRecBtn").textContent = "🎤 อัดเสียงตอบ";
    $("#pfActionBtn").textContent = (safeIdx < qTotal - 1)
      ? `ส่งคำตอบข้อที่ ${safeIdx + 1} →`
      : `✓ ตรวจผลรวม (${qTotal} ข้อ)`;
  }
}

$("#pfPitchListenBtn").onclick = () => speak("ポートフォリオの作品について紹介してください。", 0.95);
$("#pfPitchThBtn").onclick = () => $("#pfPitchPromptTh").classList.toggle("hide");
$("#pfPitchHintBtn").onclick = () => {
  const box = $("#pfPitchHintBox");
  box.classList.toggle("hide");
  if(!box.classList.contains("hide")) triggerAnim(box, "anim-pop");
};
$("#pfPitchSampleListen").onclick = () => {
  if(!uploadedPdfAnalysis) return;
  const stepKey = String(getStageMeta(activeStageId).step === 3 ? 3 : 2);
  speak(uploadedPdfAnalysis.pitchSamples[stepKey].jp, 1);
};
$("#pfPitchSampleSlow").onclick = () => {
  if(!uploadedPdfAnalysis) return;
  const stepKey = String(getStageMeta(activeStageId).step === 3 ? 3 : 2);
  speak(uploadedPdfAnalysis.pitchSamples[stepKey].jp, 0.65);
};
$("#pfPitchClearBtn").onclick = () => { $("#pfPitchTx").value = ""; $("#pfPitchMsg").textContent = ""; };

$("#pfListenQ").onclick = () => uploadedPdfAnalysis && speak(uploadedPdfAnalysis.questions[pfQuestionIdx].qJp, 0.95);
$("#pfToggleQTh").onclick = () => $("#pfQTh").classList.toggle("hide");
$("#pfToggleHint").onclick = () => {
  const box = $("#pfHintBox");
  box.classList.toggle("hide");
  if(!box.classList.contains("hide")) triggerAnim(box, "anim-pop");
};
$("#pfListenA").onclick = () => {
  if(!uploadedPdfAnalysis) return;
  const stepKey = String(getStageMeta(activeStageId).step === 3 ? 3 : 2);
  speak(uploadedPdfAnalysis.questions[pfQuestionIdx].ans[stepKey].jp, 1);
};
$("#pfListenASlow").onclick = () => {
  if(!uploadedPdfAnalysis) return;
  const stepKey = String(getStageMeta(activeStageId).step === 3 ? 3 : 2);
  speak(uploadedPdfAnalysis.questions[pfQuestionIdx].ans[stepKey].jp, 0.65);
};
$("#pfClearBtn").onclick = () => { $("#pfTx").value = ""; $("#pfResult").innerHTML = ""; $("#pfMsg").textContent = ""; };

let pfRec = null;
$("#pfRecBtn").onclick = () => {
  const targetTa = (pfStagePhase === "pitch") ? $("#pfPitchTx") : $("#pfTx");
  const targetMsg = (pfStagePhase === "pitch") ? $("#pfPitchMsg") : $("#pfMsg");
  const idleLabel = (pfStagePhase === "pitch") ? "🎤 พูดนำเสนอ" : "🎤 อัดเสียงตอบ";

  if(!SR){ targetMsg.textContent = "• พิมพ์แทนได้"; return; }
  if(pfRec){ pfRec.stop(); return; }
  stopCurrentAudio();

  const r = pfRec = new SR();
  r.lang = "ja-JP";
  r.continuous = true;
  r.interimResults = true;
  const startVal = targetTa.value;

  r.onresult = e => {
    let f = "", i = "";
    for(const x of e.results){ (x.isFinal ? (f += x[0].transcript) : (i += x[0].transcript)); }
    targetTa.value = startVal + f + i;
  };
  r.onerror = e => { targetMsg.textContent = "• ผิดพลาด: " + e.error; };
  r.onend = () => {
    pfRec = null;
    $("#pfRecBtn").textContent = idleLabel;
    $("#pfRecBtn").classList.remove("recording");
    $("#pfWave").classList.add("hide");
    targetMsg.textContent = "";
  };

  $("#pfRecBtn").textContent = "⏹ หยุด";
  $("#pfRecBtn").classList.add("recording");
  $("#pfWave").classList.remove("hide");
  targetMsg.textContent = "• กำลังฟัง…";
  r.start();
};

function scorePortfolioAnswer(text){
  let s = 78;
  if(/アプリ|システム|デザイン|ポスター|ゲーム|作品|制作|開発|工夫|こだわり|使っ|設計|実装|担当|ツール|学|改善|直/.test(text)) s += 12;
  else s -= 10;
  if(/ております|考えております|いたしました|ます|です/.test(text)) s += 5;
  if(CASUAL.test(text)) s -= 30;
  const fillHits = text.match(FILL) || [];
  if(fillHits.length) s -= Math.min(12, fillHits.length * 4);
  if(text.length < 10) s -= 15;
  return Math.max(0, Math.min(100, s));
}

$("#pfActionBtn").onclick = () => {
  if(pfRec) pfRec.stop();
  if(!uploadedPdfAnalysis) return;

  if(pfStagePhase === "pitch"){
    const pitchText = $("#pfPitchTx").value.trim();
    if(!pitchText){
      $("#pfPitchMsg").textContent = "• กรุณาพูดนำเสนอผลงานก่อน";
      return;
    }
    const bad = findBad(pitchText);
    if(bad.length){
      playSfx("bad");
      showClearToast("⚠ พบคำไม่สุภาพ กรุณาพูดนำเสนอใหม่");
      return;
    }

    pfStagePhase = "question";
    pfQuestionIdx = 0;
    pfAnswers = [];
    pfQuestionScores = [];
    $("#pfTx").value = "";
    $("#pfResult").innerHTML = "";
    $("#pfHintBox").classList.add("hide");
    $("#pfQTh").classList.add("hide");

    renderPortfolio();
    triggerAnim($("#pfStepQuestion"), "anim-pop");
    speak(uploadedPdfAnalysis.questions[0].qJp, 0.95);
    return;
  }

  const ansText = $("#pfTx").value.trim();
  if(!ansText){
    $("#pfMsg").textContent = "• กรุณาตอบคำถามก่อนส่ง";
    return;
  }

  const badSingle = findBad(ansText);
  if(badSingle.length){
    playSfx("bad");
    $("#pfResult").innerHTML = alertBox(badSingle);
    triggerAnim($("#pfResult"), "anim-pop");
    return;
  }

  const singleScore = scorePortfolioAnswer(ansText);
  pfAnswers[pfQuestionIdx] = ansText;
  pfQuestionScores[pfQuestionIdx] = singleScore;

  const qTotal = uploadedPdfAnalysis.questions.length;

  if(pfQuestionIdx < qTotal - 1){
    const prevNum = pfQuestionIdx + 1;
    pfQuestionIdx++;
    $("#pfTx").value = "";
    $("#pfMsg").textContent = "";
    $("#pfHintBox").classList.add("hide");
    $("#pfQTh").classList.add("hide");
    renderPortfolio();
    $("#pfResult").innerHTML = `<div class="find ok" style="margin:6px 0"><p style="font-size:.86rem"><span class="pill">ข้อ ${prevNum}</span>บันทึกคำตอบแล้ว (${singleScore} คะแนน) — ผู้สัมภาษณ์กำลังถามข้อที่ ${pfQuestionIdx + 1} ต่อ...</p></div>`;
    triggerAnim($("#pfStepQuestion"), "anim-pop");
    speak(uploadedPdfAnalysis.questions[pfQuestionIdx].qJp, 0.95);
    return;
  }

  const combinedSpeech = `${$("#pfPitchTx").value.trim()} ${pfAnswers.join(" ")}`;
  const avgQScore = Math.round(pfQuestionScores.reduce((a, b) => a + b, 0) / qTotal);
  const tips = [];
  let pfScore = avgQScore;

  const lowerSpoken = combinedSpeech.toLowerCase();
  const matchedKws = uploadedPdfAnalysis.keywordsForCheck.filter(kw => lowerSpoken.includes(kw));
  if(matchedKws.length > 0){
    pfScore = Math.min(100, pfScore + 8);
    tips.push(["ok", "ตรงกับ PDF", `ตรงกับเนื้อหาในไฟล์ (${matchedKws.slice(0, 3).join(", ")})`]);
  } else if(uploadedPdfAnalysis.charCount >= 60){
    tips.push(["warn", "เชื่อมโยง PDF", `ลองพูดชื่อทักษะในไฟล์ (${uploadedPdfAnalysis.detectedLabels.slice(0, 2).join(", ")}) เพิ่มเติม`]);
  }

  if(CASUAL.test(combinedSpeech)){
    pfScore = Math.max(0, pfScore - 20);
    tips.push(["bad", "ความสุภาพ", "พบคำลงท้ายไม่เป็นทางการ ควรใช้รูปสุภาพ です/ます หรือ いたしました"]);
  } else {
    tips.push(["ok", "ความสุภาพ", "ใช้รูปประโยคสุภาพเหมาะสมกับการสัมภาษณ์ทั้ง 3 ข้อ"]);
  }

  const fillHits = combinedSpeech.match(FILL) || [];
  if(fillHits.length){
    tips.push(["warn", "คำเติม", `พบ ${[...new Set(fillHits)].join(", ")} (${fillHits.length} ครั้ง)`]);
  }

  pfScore = Math.max(0, Math.min(100, pfScore));
  const passed = (pfScore >= 60 && !CASUAL.test(combinedSpeech));

  $("#pfResult").innerHTML = `
    <div style="margin-bottom:6px"><strong>คะแนนรวม 3 คำถาม: <span class="big ${pfScore >= 85 ? "ok" : passed ? "warn" : "bad"}" style="font-size:1.5rem">${pfScore}</span> / 100</strong></div>
    <p class="note" style="margin:0 0 8px">ข้อ 1: ${pfQuestionScores[0]} • ข้อ 2: ${pfQuestionScores[1]} • ข้อ 3: ${pfQuestionScores[2]}</p>
    ${tips.map(([c,t,m])=>`<div class="find ${c}" style="margin:5px 0"><p style="font-size:.86rem"><span class="pill">${t}</span>${esc(m)}</p></div>`).join("")}
    <div class="row" style="margin-top:10px">
      ${passed
        ? `<button type="button" class="btn sm main" onclick="openMainView('viewHub')">กลับสู่แผนที่ด่าน →</button>`
        : `<button type="button" class="btn sm" onclick="restartPortfolioQuestions()">🔄 ลองตอบ 3 คำถามใหม่</button>`}
    </div>
  `;
  triggerAnim($("#pfResult"), "anim-pop");

  if(passed){
    completeStage(activeStageId, pfScore);
  }
};

/* =========================================================
   การทำงานของด่าน BOSS (STAGE 305) — 4 ช่วงต่อเนื่อง
   ========================================================= */
let bossStep = 1;
let bossScores = [];
let bossAnswers = [];

function getBossPhaseData(stepNum){
  const hasRichPdf = uploadedPdfAnalysis && uploadedPdfAnalysis.isRich;
  const mainSkill = hasRichPdf ? uploadedPdfAnalysis.mainJpSkill : "デジタル制作";
  const skillTag = hasRichPdf ? uploadedPdfAnalysis.detectedLabels[0] : "Portfolio";

  const phases = {
    1: {
      tag: "ช่วงที่ 1 / 4 • แนะนำตัว (自己紹介)",
      hint: "แนะนำตัวให้ครบโครงสร้าง: ทักทาย ชื่อ คณะ จุดแข็ง และความตั้งใจ",
      jp: "「それでは、まず自己紹介をお願いします。」",
      yomi: "それでは、まずじこしょうかいをおねがいします。",
      th: "ก่อนอื่น เชิญแนะนำตัวได้เลยครับ/ค่ะ",
      inputLabel: "คำตอบช่วงที่ 1 (แนะนำตัว)",
      placeholder: "กดปุ่ม 'อัดเสียงตอบ' ด้านล่าง หรือพิมพ์คำแนะนำตัวภาษาญี่ปุ่นที่นี่...",
      recBtnText: "🎤 อัดเสียงตอบ",
      submitBtnText: "ส่งช่วงที่ 1 → ไปพรีเซนต์งาน"
    },
    2: {
      tag: "ช่วงที่ 2 / 4 • นำเสนอ Portfolio (ポートフォリオ発表)",
      hint: "อัปโหลดหรือตรวจสอบไฟล์ Portfolio แล้วพูดแนะนำผลงานหลักและบทบาทของคุณ",
      jp: "「ありがとうございます。続いて、ポートフォリオの作品について紹介してください。」",
      yomi: "ありがとうございます。つづいて、ぽーとふぉりおのさくひんについてしょうかいしてください。",
      th: "ขอบคุณครับ/ค่ะ ต่อไปเชิญนำเสนอผลงานใน Portfolio ของคุณได้เลย",
      inputLabel: "คำนำเสนอช่วงที่ 2 (พรีเซนต์ Portfolio)",
      placeholder: "กดปุ่ม 'พูดนำเสนอ' ด้านล่าง หรือพิมพ์คำบรรยายผลงานภาษาญี่ปุ่นที่นี่...",
      recBtnText: "🎤 พูดนำเสนอ",
      submitBtnText: "นำเสนอเสร็จแล้ว → ตอบคำถาม"
    },
    3: {
      tag: "ช่วงที่ 3 / 4 • ตอบคำถามจากผลงาน Portfolio",
      hint: hasRichPdf
        ? `ผู้สัมภาษณ์ถามเจาะลึกเกี่ยวกับ "${skillTag}" จากไฟล์ Portfolio ของคุณ`
        : "ตอบคำถามเกี่ยวกับจุดที่ตั้งใจออกแบบ การแก้ปัญหา และเครื่องมือที่ใช้ในผลงาน",
      jp: hasRichPdf
        ? `「発表ありがとうございます。ファイルにある「${mainSkill}」について、一番工夫した点や技術的な課題の解決方法を教えてください。」`
        : "「発表ありがとうございます。この作品の中で一番工夫した点や、大変だったことの解決方法を教えてください。」",
      yomi: hasRichPdf
        ? `はっぴょうありがとうございます。ふぁいるにある「${mainSkill}」について、いちばんくふうしたてんやぎじゅつてきなかだいのかいけつほうほうをおしえてください。`
        : "はっぴょうありがとうございます。このさくひんのなかでいちばんくふうしたてんや、たいへんだったことのかいけつほうほうをおしえてください。",
      th: hasRichPdf
        ? `ขอบคุณที่นำเสนอครับ/ค่ะ เกี่ยวกับ "${skillTag}" ในไฟล์ ช่วยเล่าจุดที่ตั้งใจออกแบบหรือวิธีแก้ปัญหาทางเทคนิคให้ฟังหน่อย`
        : "ขอบคุณที่นำเสนอครับ/ค่ะ ช่วยเล่าจุดที่ตั้งใจออกแบบหรือวิธีแก้ปัญหาในส่วนที่ยากที่สุดของผลงานนี้ให้ฟังหน่อย",
      inputLabel: "คำตอบช่วงที่ 3 (คำถามจาก Portfolio)",
      placeholder: "กดปุ่ม 'อัดเสียงตอบ' ด้านล่าง หรือพิมพ์คำตอบภาษาญี่ปุ่นที่นี่...",
      recBtnText: "🎤 อัดเสียงตอบ",
      submitBtnText: "ส่งคำตอบช่วงที่ 3 → ข้อสุดท้าย"
    },
    4: {
      tag: "ช่วงที่ 4 / 4 • คำถามสัมภาษณ์ปิดท้าย (志望動機・応用力)",
      hint: "ตอบเป้าหมายการฝึกงานและการนำทักษะในมหาวิทยาลัยมาสร้างประโยชน์ให้บริษัท",
      jp: "「最後に、大学で学んだ専門知識や制作経験を、御社での業務にどのように活かしたいと考えていますか。」",
      yomi: "さいごに、だいがくでまなんだせんもんちしきやせいさくけいけんを、おんしゃでのぎょうむにどのようにいかしたいとかんがえていますか。",
      th: "สุดท้ายนี้ ต้องการนำความรู้เฉพาะทางและประสบการณ์สร้างผลงานจากมหาวิทยาลัย มาใช้ประโยชน์กับงานของบริษัทเราอย่างไรครับ/ค่ะ?",
      inputLabel: "คำตอบช่วงที่ 4 (คำถามสัมภาษณ์ปิดท้าย)",
      placeholder: "กดปุ่ม 'อัดเสียงตอบ' ด้านล่าง หรือพิมพ์คำตอบภาษาญี่ปุ่นที่นี่...",
      recBtnText: "🎤 อัดเสียงตอบ",
      submitBtnText: "✓ ส่งคำตอบและสรุปผลสอบ"
    }
  };
  return phases[stepNum] || phases[1];
}

function renderBossPdfBox(){
  if(uploadedPdfAnalysis){
    $("#bossUploadPdfBtn").classList.add("hide");
    $("#bossPdfSummaryBox").classList.remove("hide");
    $("#bossPdfFileName").textContent = `📄 ${uploadedPdfAnalysis.fileName}`;
    $("#bossPdfPageBadge").textContent = `${uploadedPdfAnalysis.numPages} หน้า`;
    $("#bossPdfDetectedTags").innerHTML = uploadedPdfAnalysis.detectedLabels.map(t => `<span class="pf-tag">${esc(t)}</span>`).join("");
    $("#bossPdfHelpNote").textContent = "โหลดข้อมูลไฟล์ Portfolio เรียบร้อย (สามารถกด 'เปลี่ยนไฟล์' ได้หากต้องการอัปโหลดใหม่)";
  } else {
    $("#bossUploadPdfBtn").classList.remove("hide");
    $("#bossPdfSummaryBox").classList.add("hide");
    $("#bossPdfHelpNote").textContent = "อัปโหลดไฟล์ Portfolio (.pdf) เพื่อใช้ประกอบการนำเสนอและให้ผู้สัมภาษณ์ตั้งคำถามจากผลงานของคุณ";
  }
}

async function handleBossPdfFile(file){
  if(!file) return;
  $("#bossUploadPdfBtn").classList.add("hide");
  $("#bossPdfSummaryBox").classList.add("hide");
  $("#bossPdfStatus").classList.remove("hide");
  $("#bossPdfStatus").innerHTML = `⏳ กำลังประมวลผลไฟล์ <strong>${esc(file.name)}</strong> ด้วย Python...`;

  try{
    const analysis = await uploadPdfToBackend(file);
    savePortfolioAnalysis(analysis);
    $("#bossPdfStatus").classList.add("hide");
    renderBossPdfBox();
    triggerAnim($("#bossPdfSummaryBox"), "anim-pop");
    playSfx("pop");
    showClearToast(`📄 แนบไฟล์ ${analysis.fileName} เรียบร้อยแล้ว`);
  } catch(err){
    $("#bossPdfStatus").innerHTML = `<span class="bad">❌ ${esc(err.message || "อ่านไฟล์ไม่ได้")}</span>`;
    $("#bossUploadPdfBtn").classList.remove("hide");
    playSfx("bad");
  }
}

$("#bossUploadPdfBtn").onclick = () => $("#bossPdfInput").click();
$("#bossChangePdfBtn").onclick = () => {
  if(bossRec) bossRec.stop();
  $("#bossPdfInput").value = "";
  $("#bossPdfInput").click();
};
$("#bossPdfInput").onchange = e => handleBossPdfFile(e.target.files[0]);

function renderBossPhase(){
  const p = getBossPhaseData(bossStep);

  for(let i = 1; i <= 4; i++){
    const pill = $(`#bossPill${i}`);
    if(!pill) continue;
    pill.className = "boss-step-pill" + (i < bossStep ? " done" : i === bossStep ? " active" : "");
  }

  $("#bossStepTag").textContent = p.tag;
  $("#bossStepHint").textContent = p.hint;
  $("#bossQJp").textContent = p.jp;
  $("#bossQYomi").textContent = p.yomi;
  $("#bossQTh").textContent = p.th;
  $("#bossQTh").classList.add("hide");

  $("#bossPdfBox").classList.toggle("hide", bossStep !== 2);
  if(bossStep === 2) renderBossPdfBox();

  $("#bossInputLabel").textContent = p.inputLabel;
  $("#bossTx").placeholder = p.placeholder;
  $("#bossRecBtn").textContent = p.recBtnText;
  $("#bossSubmitStepBtn").textContent = p.submitBtnText;
}

function startBossStage(){
  bossStep = 1;
  bossScores = [];
  bossAnswers = [];
  $("#bossTx").value = "";
  $("#bossResult").innerHTML = "";
  $("#bossInputBox").classList.remove("hide");
  $("#bossDock").classList.remove("hide");
  renderBossPhase();
  openMainView("viewBoss");
  speak(getBossPhaseData(1).jp.replace(/[「」]/g, ""), 0.95);
}

$("#bossListenBtn").onclick = () => {
  const cur = getBossPhaseData(bossStep);
  speak(cur.jp.replace(/[「」]/g, ""), 0.95);
};
$("#bossToggleQThBtn").onclick = () => $("#bossQTh").classList.toggle("hide");

let bossRec = null;
$("#bossRecBtn").onclick = () => {
  const idleLabel = getBossPhaseData(bossStep).recBtnText;
  if(!SR){$("#bossMsg").textContent="เบราว์เซอร์นี้ไม่รองรับการรับเสียง ลองพิมพ์คำตอบแทนได้ครับ";return}
  if(bossRec){bossRec.stop();return}
  stopCurrentAudio();
  const r = bossRec = new SR(); r.lang = "ja-JP"; r.continuous = true; r.interimResults = true;
  const startVal = $("#bossTx").value;
  r.onresult = e => {
    let f="", i="";
    for(const x of e.results){ (x.isFinal ? (f+=x[0].transcript) : (i+=x[0].transcript)); }
    $("#bossTx").value = startVal + f + i;
  };
  r.onerror = e => {$("#bossMsg").textContent = "เกิดข้อผิดพลาด: " + e.error};
  r.onend = () => { bossRec = null; $("#bossRecBtn").textContent = idleLabel; $("#bossRecBtn").classList.remove("recording"); $("#bossWave").classList.add("hide"); $("#bossMsg").textContent = ""; };
  $("#bossRecBtn").textContent = "⏹ หยุดอัด"; $("#bossRecBtn").classList.add("recording"); $("#bossWave").classList.remove("hide"); $("#bossMsg").textContent = "กำลังฟัง… พูดได้เลย";
  r.start();
};

$("#bossClearBtn").onclick = () => { $("#bossTx").value = ""; };

function scoreBossPhase(stepNum, text){
  if(findBad(text).length) return 0;
  let s = 82;

  if(CASUAL.test(text)) s -= 25;
  if(/貴社/.test(text)) s -= 10;
  VOCAB_CASUAL_PAIRS.forEach(([a]) => { if(text.includes(a)) s -= 8; });
  const fillHits = text.match(FILL) || [];
  if(fillHits.length) s -= Math.min(12, fillHits.length * 4);
  if(text.length < 15) s -= 18;

  if(stepNum === 1){
    if(/申します/.test(text)) s += 6;
    if(/大学|学部|学科|専攻/.test(text)) s += 4;
    if(/強み|得意|長所|課題解決|よろしくお願い/.test(text)) s += 5;
  } else if(stepNum === 2){
    if(/アプリ|システム|デザイン|ポスター|ゲーム|作品|制作|開発|担当|取り組/.test(text)) s += 8;
    if(uploadedPdfAnalysis){
      const lowerSpoken = text.toLowerCase();
      const matched = uploadedPdfAnalysis.keywordsForCheck.filter(kw => lowerSpoken.includes(kw));
      if(matched.length > 0) s += 8;
    }
  } else if(stepNum === 3){
    if(/工夫|こだわり|分析|改善|解決|設計|実装|ツール|使っ/.test(text)) s += 10;
    if(/ております|いたしました|ます|です/.test(text)) s += 4;
  } else if(stepNum === 4){
    if(/活か|貢献|吸収|御社|考えております|努め/.test(text)) s += 12;
  }

  return Math.max(0, Math.min(100, s));
}

$("#bossSubmitStepBtn").onclick = () => {
  if(bossRec) bossRec.stop();
  const ans = $("#bossTx").value.trim();
  if(!ans){
    $("#bossMsg").textContent = bossStep === 2
      ? "กรุณาพูดนำเสนอผลงานหรือพิมพ์คำบรรยายก่อนไปต่อ"
      : "กรุณาพูดหรือพิมพ์คำตอบก่อนส่ง";
    return;
  }
  const bad = findBad(ans);
  if(bad.length){
    playSfx("bad");
    $("#bossResult").innerHTML = alertBox(bad);
    triggerAnim($("#bossResult"), "anim-pop");
    return;
  }

  const sc = scoreBossPhase(bossStep, ans);
  bossScores.push(sc);
  bossAnswers.push(ans);

  if(bossStep < 4){
    const prevStep = bossStep;
    const prevLabel = ["แนะนำตัว", "นำเสนอ Portfolio", "ตอบคำถามจากผลงาน"][prevStep - 1];
    bossStep++;
    $("#bossTx").value = "";
    $("#bossMsg").textContent = "";
    renderBossPhase();
    $("#bossResult").innerHTML = `<div class="card"><span class="pill ok">บันทึกช่วงที่ ${prevStep} (${prevLabel}) แล้ว • ${sc} คะแนน</span><p class="note">ผู้สัมภาษณ์กำลังดำเนินการต่อในช่วงที่ ${bossStep}...</p></div>`;
    triggerAnim($("#bossCard"), "anim-pop");
    speak(getBossPhaseData(bossStep).jp.replace(/[「」]/g, ""), 0.95);
  } else {
    for(let i = 1; i <= 4; i++){
      const pill = $(`#bossPill${i}`);
      if(pill) pill.className = "boss-step-pill done";
    }
    const avgScore = Math.round(bossScores.reduce((a, b) => a + b, 0) / bossScores.length);
    const passed = avgScore >= 80;
    $("#bossInputBox").classList.add("hide");
    $("#bossPdfBox").classList.add("hide");
    $("#bossDock").classList.add("hide");
    if(passed) completeStage(activeStageId, avgScore);
    else playSfx("bad");

    $("#bossResult").innerHTML = `
      <div class="card" style="border:2px solid ${passed ? "var(--ok)" : "var(--warn)"}">
        <strong>${passed ? "🏆 พิชิตสนามสอบสัมภาษณ์จริง (STAGE 305) สำเร็จ!" : "🎯 ยังไม่ผ่านเกณฑ์ Boss (ต้องการคะแนนเฉลี่ย 80 คะแนนขึ้นไป)"}</strong>
        <p class="th" style="margin-top:8px">คะแนนเฉลี่ยรวม 4 ช่วง: <span class="big ${passed ? "ok" : "warn"}">${avgScore}</span> / 100</p>
        <div class="scores" style="margin-top:12px">
          <div><div style="display:flex;justify-content:space-between"><span>1. แนะนำตัว</span><b>${bossScores[0]}</b></div><div class="bar"><i style="width:${bossScores[0]}%"></i></div></div>
          <div><div style="display:flex;justify-content:space-between"><span>2. พรีเซนต์ Portfolio</span><b>${bossScores[1]}</b></div><div class="bar"><i style="width:${bossScores[1]}%"></i></div></div>
          <div><div style="display:flex;justify-content:space-between"><span>3. คำถามจากผลงาน</span><b>${bossScores[2]}</b></div><div class="bar"><i style="width:${bossScores[2]}%"></i></div></div>
          <div><div style="display:flex;justify-content:space-between"><span>4. คำถามปิดท้าย</span><b>${bossScores[3]}</b></div><div class="bar"><i style="width:${bossScores[3]}%"></i></div></div>
        </div>
        <div class="row" style="margin-top:16px">
          <button type="button" class="btn main" onclick="openMainView('viewHub')">กลับไปดูแผนที่ด่าน →</button>
          ${!passed ? `<button type="button" class="btn" onclick="startBossStage()">ลองสอบ Boss ใหม่อีกครั้ง</button>` : ""}
        </div>
      </div>`;
    triggerAnim($("#bossResult"), "anim-pop");
  }
};

/* =========================================================
   เกม Flashcard Quiz 3 ตัวเลือก
   ========================================================= */
let vqQueue = [];
let vqWrongList = [];
let vqMasteredCount = 0;
let vqWrongAttempts = 0;
let vqIsReviewRound = false;
let vqLocked = false;
let vqCurrentItem = null;

function shuffleArr(arr){
  const a = arr.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initVocabQuiz(){
  const data = getVocabList();
  vqQueue = shuffleArr(data);
  vqWrongList = [];
  vqMasteredCount = 0;
  vqWrongAttempts = 0;
  vqIsReviewRound = false;
  vqLocked = false;

  $("#vqPlayArea").classList.remove("hide");
  $("#vqCompleteArea").classList.add("hide");
  renderVocabQuizStep();
}

function renderVocabQuizStep(){
  const total = getVocabList().length;

  if(vqQueue.length === 0){
    if(vqWrongList.length > 0){
      vqQueue = shuffleArr(vqWrongList);
      vqWrongList = [];
      vqIsReviewRound = true;
    } else {
      const accuracyScore = Math.max(65, Math.round((total / (total + vqWrongAttempts)) * 100));
      $("#vqPlayArea").classList.add("hide");
      $("#vqCompleteArea").classList.remove("hide");
      $("#vqSummaryText").textContent = vqWrongAttempts === 0
        ? `ยอดเยี่ยม! ตอบถูกครบทั้ง ${total} คำรวดเดียวโดยไม่ผิดเลย`
        : `ทบทวนและตอบถูกครบทั้ง ${total} คำแล้ว (ตอบผิดรวม ${vqWrongAttempts} ครั้ง)`;
      triggerAnim($("#vqCompleteArea"), "anim-pop");
      completeStage(activeStageId, accuracyScore);
      return;
    }
  }

  vqCurrentItem = vqQueue[0];
  vqLocked = false;

  const badge = $("#vqRoundBadge");
  badge.className = "vq-round-pill" + (vqIsReviewRound ? " review" : "");
  badge.innerHTML = vqIsReviewRound
    ? `🔁 รอบทบทวนข้อที่ผิด • ผ่านแล้ว ${vqMasteredCount} / ${total}`
    : `• ผ่านแล้ว ${vqMasteredCount} / ${total}`;

  $("#vqQueueText").textContent = `เหลือ ${vqQueue.length} ข้อ`;
  $("#vqProgFill").style.width = `${(vqMasteredCount / total) * 100}%`;

  const jpEl = $("#vqJp");
  jpEl.textContent = vqCurrentItem.jp;
  jpEl.style.fontSize = vqCurrentItem.jp.length > 8 ? "1.6rem" : "";
  $("#vqYomi").textContent = vqCurrentItem.yomi;
  triggerAnim($("#vqCard"), "anim-pop");

  const pool = getVocabList().filter(x => x.th !== vqCurrentItem.th);
  const distractors = shuffleArr(pool).slice(0, 2);
  const options = shuffleArr([vqCurrentItem, ...distractors]);
  const labels = ["A", "B", "C"];

  $("#vqChoices").innerHTML = options.map((opt, idx) => `
    <button type="button" class="vq-choice-btn" data-correct="${opt.th === vqCurrentItem.th ? "1" : "0"}">
      <span class="vq-choice-key">${labels[idx]}</span>
      <span>${esc(opt.th)}</span>
    </button>
  `).join("");
}

$("#vqListenBtn").onclick = () => {
  if(vqCurrentItem) speak(vqCurrentItem.say || vqCurrentItem.jp, 0.95);
};

$("#vqChoices").onclick = e => {
  const btn = e.target.closest(".vq-choice-btn");
  if(!btn || vqLocked) return;
  vqLocked = true;

  const isCorrect = btn.dataset.correct === "1";
  document.querySelectorAll(".vq-choice-btn").forEach(b => b.disabled = true);

  if(isCorrect){
    btn.classList.add("is-correct");
    playSfx("pop");
    vqMasteredCount++;
    vqQueue.shift();
    setTimeout(renderVocabQuizStep, 650);
  } else {
    btn.classList.add("is-wrong");
    playSfx("bad");
    vqWrongAttempts++;
    const missed = vqQueue.shift();
    vqWrongList.push(missed);
    setTimeout(renderVocabQuizStep, 1050);
  }
};

$("#vqRestartBtn").onclick = initVocabQuiz;

/* =========================================================
   คำศัพท์ & Flashcard
   ========================================================= */
function renderVocab(keyword = ""){
  const data = getVocabList();
  const q = keyword.trim().toLowerCase();
  const list = q
    ? data.filter(v => v.jp.includes(q) || v.yomi.includes(q) || v.th.toLowerCase().includes(q))
    : data;

  if(!list.length){
    $("#vocabList").innerHTML = `<div class="card"><p class="msg" style="text-align:center;margin:12px 0">ไม่พบคำศัพท์ที่ตรงกับ “${esc(keyword)}”</p></div>`;
    return;
  }

  $("#vocabList").innerHTML = list.map((v, idx) => `
    <div class="vocab-word-card">
      <div>
        <span class="vocab-num-tag">#${String(idx + 1).padStart(2, "0")}</span>
        <p class="jp" style="margin:0;font-size:1.22rem">${v.jp}</p>
        <p class="yomi" style="font-size:.86rem">${v.yomi}</p>
        <p class="th" style="margin:4px 0 0;font-size:.94rem">${v.th}</p>
      </div>
      <button type="button" class="btn vocab-round-speaker" data-say="${v.say || v.jp}" title="ฟังเสียง">🔊</button>
    </div>
  `).join("");
}

$("#vocabSearchInput").oninput = e => renderVocab(e.target.value);

$("#vocabList").onclick = e => {
  const b = e.target.closest("button"); if(!b) return;
  if(b.dataset.say) speak(b.dataset.say, 0.95);
};

$("#openVocabListBtn").onclick = () => {
  $("#vocabSearchInput").value = "";
  renderVocab();
  openMainView("viewVocabList");
};
$("#listBackVocabHubBtn").onclick = () => openMainView("viewVocab");

let fcIdx = 0;
let fcFlipped = false;

function renderFlashcard(){
  const data = getVocabList();
  const item = data[fcIdx] || data[0];
  fcFlipped = false;
  $("#fcCardInner").classList.remove("is-flipped");
  const jpEl = $("#fcJp");
  jpEl.textContent = item.jp;
  jpEl.style.fontSize = item.jp.length > 8 ? "1.55rem" : "";
  $("#fcYomi").textContent = item.yomi;
  $("#fcTh").textContent = item.th;
  $("#fcProgNum").textContent = `${fcIdx + 1} / ${data.length}`;
  $("#fcProgFill").style.width = `${((fcIdx + 1) / data.length) * 100}%`;
  $("#fcPrevBtn").disabled = (fcIdx === 0);
  $("#fcNextBtn").disabled = (fcIdx === data.length - 1);
}

function toggleFlashcard(){
  fcFlipped = !fcFlipped;
  $("#fcCardInner").classList.toggle("is-flipped", fcFlipped);
  playSfx("flip");
}

$("#openFlashcardBtn").onclick = () => {
  fcIdx = 0;
  renderFlashcard();
  openMainView("viewFlashcard");
};

$("#fcBackVocabBtn").onclick = () => openMainView("viewVocab");
$("#fcFlipBtn").onclick = toggleFlashcard;
$("#fcScene").onclick = e => {
  if(e.target.closest("#fcListenBtn")) return;
  toggleFlashcard();
};
$("#fcListenBtn").onclick = () => {
  const item = getVocabList()[fcIdx];
  speak(item.say || item.jp, 0.95);
};

function prevCard(){
  if(fcIdx > 0){ fcIdx--; renderFlashcard(); triggerAnim($("#fcScene"), "anim-pop"); }
}
function nextCard(){
  const len = getVocabList().length;
  if(fcIdx < len - 1){ fcIdx++; renderFlashcard(); triggerAnim($("#fcScene"), "anim-pop"); }
}
$("#fcPrevBtn").onclick = prevCard;
$("#fcNextBtn").onclick = nextCard;

document.addEventListener("keydown", e => {
  if($("#viewFlashcard").classList.contains("hide")) return;
  if(e.code === "Space"){ e.preventDefault(); toggleFlashcard(); }
  else if(e.code === "ArrowLeft") prevCard();
  else if(e.code === "ArrowRight") nextCard();
});

/* =========================================================
   ระบบวิเคราะห์และให้คะแนน (โหมดแนะนำตัว)
   ========================================================= */
const FILL=/えーと|えっと|あのー|あの|まあ|なんか|えー|うーん/g;
const VOCAB_CASUAL_PAIRS=[["バイト","アルバイト"],["すごく","大変 / 非常に"],["めっちゃ","非常に"],["やっぱり","やはり"],["ちょっと","少し"],["僕","私"],["俺","私"],["でも","しかし"],["あと","また"],["いっぱい","たくさん / 多く"]];
const GRAM=[[/(大学|学校|会社)に(勉強|働)/,"ที่สถานที่ทำกิจกรรม (เรียน/ทำงาน) ใช้ で ไม่ใช่ に เช่น 大学で勉強"],[/を好き/,"ใช้ が好き ไม่ใช่ を好き"],[/私の名前は[^。]*です/,"ในการสัมภาษณ์ นิยมใช้ 〇〇と申します มากกว่า 名前は〜です"]];
const CASUAL=/だよ|じゃん|っす|だけど|なんだ|ですよね|だから/;
const BADW=["クソ","くそ","糞","クズ","馬鹿","バカ","ばか(?!り)","アホ","阿呆","あほ","死ね","殺す","ぶっ殺","くたばれ","うざい","ウザ[いイ]","きもい","キモ[いイ]","むかつく","ムカつ","ムカツク","ちくしょう","畜生","ふざけん","黙れ","消えろ","てめえ","てめぇ","テメ[エェ]","ブス","デブ","ハゲ","チビ","変態","キチガイ","きちがい","気違い","基地外","ちんこ","チンコ","まんこ","マンコ","ちんぽ","チンポ","セックス"];
const BADRE=new RegExp(BADW.join("|"),"gi");
const findBad=t=>[...new Set(t.replace(/\s/g,"").match(BADRE)||[])];
const alertBox=b=>`<div class="alert" role="alert"><strong>⚠ พบคำไม่เหมาะสม</strong><p>พบคำว่า ${esc(b.map(x=>"“"+x+"”").join(" "))} ในการสัมภาษณ์งานห้ามใช้คำหยาบหรือคำไม่สุภาพ ระบบจึงให้ 0 คะแนน</p></div>`;

function analyze(text,sec){
const meta = getStageMeta(activeStageId);
const pack = getCurrentLessonPack();
const F=[],hits=[],cl=[];let k=100,v=100,g=100,st=100,sp=100;
const bad=findBad(text);if(bad.length)hits.push(...bad);

if(/申します/.test(text))F.push(["ok","Keigo","ใช้ 申します แนะนำชื่อได้สุภาพถูกต้อง"]);
else if(/(と言います|といいます|です。)/.test(text)&&/はじめまして|私/.test(text)){
  if(meta.step === 1){
    F.push(["ok","Keigo","ระดับ Easy ใช้ 〜です ได้ แต่หากฝึกใช้ 〇〇と申します จะสุภาพขึ้นมาก"]);
  }else{
    k-=15;F.push(["warn","Keigo",`ระดับ ${meta.lvl} ตอนบอกชื่อควรใช้ 〇〇と申します (รูปถ่อมตัว)`]);
  }
}

const pl=(text.match(/ています/g)||[]).length,oi=(text.match(/ており(ます|ました)/g)||[]).length;
if(pl>0){
  if(meta.step === 1){
    F.push(["ok","Keigo",`ระดับ Easy ใช้รูป 〜ています ได้ถูกต้อง (${pl} ครั้ง)`]);
  }else{
    const penalty = meta.step === 3 ? 8 : 5;
    k-=Math.min(24,pl*penalty);hits.push("ています");
    F.push(["warn","Keigo",`ระดับ ${meta.lvl} พบ ています ${pl} ครั้ง แนะนำให้เปลี่ยนเป็น ております เพื่อความสุภาพในการสัมภาษณ์`]);
  }
}
if(oi>0)F.push(["ok","Keigo",`ใช้ ておる รูปถ่อมตัว ${oi} ครั้ง ยอดเยี่ยม`]);

const cm=text.match(CASUAL);if(cm){k-=15;hits.push(cm[0]);F.push(["bad","Keigo","พบสำนวนพูดแบบไม่เป็นทางการ ("+cm[0]+") ควรหลีกเลี่ยงในการสัมภาษณ์"])}
if(/御社/.test(text))F.push(["ok","Keigo","ใช้ 御社 เมื่อพูดถึงบริษัท ถูกต้อง"]);
if(/貴社/.test(text)){k-=8;hits.push("貴社");F.push(["warn","Keigo","貴社 ใช้ตอนเขียน ตอนพูดสัมภาษณ์ให้ใช้ 御社"])}

VOCAB_CASUAL_PAIRS.forEach(([a,b])=>{if(text.includes(a)){v-=12;hits.push(a);F.push(["warn","คำศัพท์",`“${a}” เป็นภาษาพูด ลองเปลี่ยนเป็น ${b}`])}});
GRAM.forEach(([re,msg])=>{const m=text.match(re);if(m){g-=20;hits.push(m[0]);F.push(["bad","ไวยากรณ์",msg])}});

const S = pack.checks;
const miss = S.filter(([,re])=>!re.test(text)).map(x=>x[0]);
const perItemPenalty = Math.round(100 / S.length);
st = Math.max(0, 100 - perItemPenalty * miss.length);
F.push(miss.length?["warn","โครงสร้าง","ยังไม่พบส่วน: "+miss.join(", ")]:["ok","โครงสร้าง","ครบทุกหัวข้อของด่านนี้ ("+S.map(x=>x[0]).join(", ")+")"]);

const chars=norm(text).length,fl=(text.match(FILL)||[]);
const sM=[];
const minSec = pack.minSec || 15;
if(sec>1){const cps=chars/sec;
sM.push(["ความเร็วพูด",cps.toFixed(1)+" ตัวอักษร/วินาที (ประมาณ)"]);
if(cps<2.2){sp-=15;F.push(["warn","การพูด","พูดค่อนข้างช้า ลองให้ต่อเนื่องขึ้นอีกนิด"])}
else if(cps>6.5){sp-=15;F.push(["warn","การพูด","พูดเร็วไป ผู้ฟังอาจตามไม่ทัน ลองชะลอและเว้นจังหวะ"])}
else F.push(["ok","การพูด","ความเร็วพูดอยู่ในช่วงที่ฟังง่าย"]);
sM.push(["ความยาว",fmt(sec)]);
if(sec<minSec){sp-=15;F.push(["warn","การพูด",`สั้นไปสำหรับด่านนี้ (ควรยาวอย่างน้อย ${minSec} วินาที)`])}
else if(sec>90){sp-=15;F.push(["warn","การพูด","ยาวเกิน 90 วินาที ควรกระชับ"])}}
else F.push(["warn","การพูด","ไม่มีข้อมูลเวลา (ใช้ข้อความที่พิมพ์) จึงไม่ประเมินความเร็ว"]);

sM.push(["คำฟุ่มเฟือย",fl.length+" ครั้ง"+(fl.length?" ("+[...new Set(fl)].join(" ")+")":"")]);
if(fl.length){sp-=Math.min(25,fl.length*7);hits.push(...fl);F.push(["warn","การพูด","พบคำเติม "+fl.length+" ครั้ง ลองหยุดเงียบสั้นๆ แทน"])}
else F.push(["ok","การพูด","ไม่พบคำฟุ่มเฟือย"]);

cl.push(["Keigo",k],["คำศัพท์",v],["ไวยากรณ์",g],["โครงสร้าง",st],["การพูด",sp]);
let C=cl.map(([n,s])=>[n,Math.max(0,Math.min(100,s))]),all=Math.round(C.reduce((a,x)=>a+x[1],0)/C.length);
if(bad.length){C=C.map(([n])=>[n,0]);all=0;F.unshift(["bad","คำไม่เหมาะสม","พบคำ "+bad.join(", ")+" ซึ่งไม่เหมาะกับการสัมภาษณ์ ระบบจึงให้ 0 คะแนน"])}
let hl=esc(text);[...new Set(hits)].sort((a,b)=>b.length-a.length).forEach(h=>{hl=hl.split(esc(h)).join("\u0001"+esc(h)+"\u0002")});
hl=hl.replace(/\u0001/g,"<mark>").replace(/\u0002/g,"</mark>");

const passed = (all >= 60 && bad.length === 0);
if(passed) completeStage(activeStageId, all);
else if(bad.length) playSfx("bad");

$("#result").innerHTML=`${bad.length?alertBox(bad):""}
<div class="card" style="border:2px solid ${passed ? "var(--ok)" : "var(--warn)"}">
  <strong>${passed ? `🎉 ผ่านเกณฑ์ด่านนี้แล้ว! (ได้รับ ${"⭐".repeat(calcStarsFromScore(all))})` : `🎯 ยังไม่ผ่านเกณฑ์ (ต้องการ 60 คะแนนขึ้นไปเพื่อปลดล็อกด่านถัดไป)`}</strong>
  ${passed ? `<div class="row"><button type="button" class="btn main" onclick="openMainView('viewHub')">กลับไปดูแผนที่ด่าน →</button></div>` : ""}
</div>
<div class="card"><p class="th" style="margin-top:0">คะแนนรวม (${meta.code})</p><div class="big">${all}<span style="font-size:1rem;color:var(--mute)"> / 100</span></div>
<div class="scores" style="margin-top:14px">${C.map(([n,s])=>`<div><div style="display:flex;justify-content:space-between"><span>${n}</span><b>${s}</b></div><div class="bar"><i style="width:${s}%"></i></div></div>`).join("")}</div></div>
<div class="card"><strong>ตัวเลขจากเสียง</strong><p class="note">${sM.map(x=>x.join(": ")).join("<br>")}</p></div>
<div class="card"><strong>ข้อความที่ตรวจ</strong><p class="jp" lang="ja">${hl}</p><p class="note">ส่วนที่ไฮไลต์คือจุดที่ควรปรับ</p></div>
<div class="card"><strong>ข้อสังเกตและคำแนะนำ</strong>${F.map(([c,t,m])=>`<div class="find ${c}"><p><span class="pill">${t}</span>${esc(m)}</p></div>`).join("")}</div>`;
triggerAnim($("#result"), "anim-pop");
$("#result").scrollIntoView({behavior:"smooth"})}

buildAllZonesHTML();
applyStageTheme(getStageMeta(1));
renderMap();
const savedUser = sessionStorage.getItem("jikoshoukai_user");
if(savedUser) enterApp(savedUser);
