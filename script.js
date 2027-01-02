const subjects = [
  { id: "chinese", name: "中餐烹調丙級", desc: "食材處理・烹調知識", icon: "鍋" },
  { id: "drink", name: "飲料調製丙級", desc: "飲品知識・調製技巧", icon: "杯" },
  { id: "baking", name: "烘焙食品丙級", desc: "原料特性・烘焙概念", icon: "麥" },
  { id: "service", name: "餐飲服務丙級", desc: "服務流程・衛生安全", icon: "桌" },
  { id: "foodcommon", name: "食品共同科目", desc: "食品安全衛生・營養健康", icon: "食" },
  { id: "jobcommon", name: "職業共同科目", desc: "職安衛・職業倫理・環保節能", icon: "職" }
];

// 原創示範題：不是官方學科題庫。正式題庫需另行匯入並核對版本。
const demoQuestions = [
  {id:"c1",subject:"chinese",q:"處理生食與熟食時，最重要的原則為何？",options:["使用相同砧板以節省時間","分開使用器具，避免交叉污染","先處理熟食再放置室溫","只要清洗刀具即可"],answer:1,explain:"生食與熟食應使用不同的砧板、刀具及容器，並妥善清潔消毒，以降低交叉污染風險。"},
  {id:"c2",subject:"chinese",q:"烹調前清洗蔬菜，較適當的方式為何？",options:["以流動清水充分清洗","長時間浸泡即可","使用清潔劑清洗","只清洗外觀明顯髒污處"],answer:0,explain:"蔬菜應以流動清水充分清洗，並依食材特性處理，不應使用一般清潔劑清洗食物。"},
  {id:"c3",subject:"chinese",q:"刀具使用完畢後，應如何處理？",options:["直接放入抽屜","以抹布擦過即可","清洗、消毒並妥善收納","浸泡在水槽中"],answer:2,explain:"刀具使用後應清洗並依規定消毒，乾燥後妥善收納，避免污染及意外。"},
  {id:"d1",subject:"drink",q:"調製飲料前，工作人員首先應注意什麼？",options:["先裝飾杯口","確認手部清潔與器具衛生","先加入冰塊","先試喝原料"],answer:1,explain:"調製前應先做好個人衛生與器具清潔，確保飲品製作過程的衛生安全。"},
  {id:"d2",subject:"drink",q:"使用量杯量取液體時，較適當的讀取方式為何？",options:["由上往下俯視","由下往上仰視","視線與液面刻度保持水平","任意角度皆可"],answer:2,explain:"讀取刻度時，視線應與液面保持水平，以減少視差造成的測量誤差。"},
  {id:"d3",subject:"drink",q:"製作含有冰塊的飲品時，冰塊應如何處理？",options:["以手直接抓取","使用專用冰鏟或夾具","使用飲料杯舀取","放在工作檯上備用"],answer:1,explain:"應使用專用冰鏟或夾具取冰，避免手部直接接觸冰塊造成污染。"},
  {id:"b1",subject:"baking",q:"烘焙配方中，秤量原料最重要的原則為何？",options:["依個人手感估計","使用適當秤具並準確秤量","所有原料都以量杯代替","先混合再估算重量"],answer:1,explain:"烘焙對原料比例較敏感，應使用適當秤具準確秤量，維持成品品質穩定。"},
  {id:"b2",subject:"baking",q:"麵粉應如何保存較適當？",options:["置於潮濕處","開封後不需密封","存放於乾燥、陰涼且密封的環境","靠近爐台方便取用"],answer:2,explain:"麵粉應避免高溫、潮濕及異味，開封後密封並置於乾燥陰涼處。"},
  {id:"b3",subject:"baking",q:"烤箱預熱的主要目的為何？",options:["讓烤盤變色","使烘烤環境達到設定溫度","讓麵糰快速發酵","減少原料重量"],answer:1,explain:"預熱可使烤箱達到配方所需溫度，讓產品在較穩定的條件下烘烤。"},
  {id:"s1",subject:"service",q:"餐飲服務中，接獲顧客反映餐點有問題時，較適當的做法為何？",options:["立即與顧客爭辯","先聆聽並確認問題，再依流程處理","假裝沒有聽見","要求顧客自行找廚房"],answer:1,explain:"服務人員應保持禮貌，先聆聽並確認顧客需求，再依店內流程協助處理。"},
  {id:"s2",subject:"service",q:"服務人員整理餐桌時，應優先注意什麼？",options:["只注意桌面外觀","確認餐具清潔並維持環境整潔","將所有餐具堆在桌邊","使用同一條抹布處理所有區域"],answer:1,explain:"餐桌整理應兼顧餐具清潔、桌面衛生及服務動線，並避免清潔工具造成交叉污染。"},
  {id:"s3",subject:"service",q:"顧客尚未用餐完畢時，服務人員應如何處理餐盤？",options:["直接收走以加快翻桌","先觀察並適時詢問，不任意打斷","提醒顧客快點用餐","將餐盤移到桌子另一側"],answer:1,explain:"應尊重顧客用餐節奏，適時觀察並在適當時機詢問，避免未經確認就收走餐盤。"}
];

// 所有正式練習題均使用已匯入的官方題庫；其餘職類待使用者補件後再開放。
const questions = officialQuestionBank;

const storeKey = "culinaryQuizV1";
let state = loadState();
let currentPage = "home";
let currentMode = "practice";
let selectedSubject = "chinese";
let activeQuestions = [];
let questionIndex = 0;
let selectedAnswer = null;
let answered = false;
let sessionCorrect = 0;
let sessionDone = 0;
let deferredInstallPrompt = null;

function loadState(){
  try{return JSON.parse(localStorage.getItem(storeKey)) || {answers:[],favorites:[],wrong:[]};}
  catch{return {answers:[],favorites:[],wrong:[]};}
}
function saveState(){localStorage.setItem(storeKey,JSON.stringify(state));}
function subjectName(id){return subjects.find(s=>s.id===id)?.name || "未分類";}
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function goPage(page){
  currentPage=page;
  document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id===page+"-page"));
  document.querySelectorAll(".nav-link").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  if(page==="home")renderHome();
  if(page==="records")renderRecords();
  if(page==="image-test")renderImageTest();
  if(page==="subjects")renderSubjects();
  if(page==="practice")renderPractice();
  window.scrollTo({top:0,behavior:"smooth"});
}

function renderImageTest(){
  const target=document.getElementById("image-test-list");
  if(!target)return;
  const imageQuestions=(Array.isArray(officialQuestionBank)?officialQuestionBank:questions)
    .filter(q=>(typeof q.imageData==="string" && q.imageData.startsWith("data:image/")) || q.imageMissing);
  const subjectOrder={chinese:0,drink:1,baking:2,service:3,foodcommon:4,jobcommon:5};
  imageQuestions.sort((a,b)=>(subjectOrder[a.subject]??99)-(subjectOrder[b.subject]??99) || a.id.localeCompare(b.id));
  if(!imageQuestions.length){
    target.innerHTML='<div class="empty-state"><strong>目前沒有讀取到圖片題目</strong><p>請確認題庫已更新，再重新整理 APP。</p></div>';
    return;
  }
  target.innerHTML=imageQuestions.map((q,index)=>`
    <article class="image-test-card">
      <div class="image-test-card-heading"><span class="image-test-number">圖片題目 ${index+1} / ${imageQuestions.length}</span><span class="image-test-id">${q.id}</span></div>
      <p class="image-test-category">${subjectName(q.subject)} · ${q.sourceGroup||"官方題庫"}</p>
      <h2>${q.q}</h2>
      ${q.imageData?`<img class="question-image image-test-photo" src="${q.imageData}" alt="題目 ${q.id} 官方附圖" loading="eager" decoding="async" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p class="image-test-error" hidden>圖片載入失敗，請檢查原始題庫圖片資料。</p>`:'<p class="image-test-error">原始 PDF 含圖片，此題已列入測試區，但圖片檔仍待補入。</p>'}
      ${q.id==="b0192"?'<p class="image-test-hint">本題四個選項均以圖片呈現，請直接比對圖中的 ①～④。</p>':""}
      ${q.options?.some(Boolean)?`<ol class="image-test-options">${q.options.map(option=>`<li>${option||"（此題無文字選項）"}</li>`).join("")}</ol>`:""}
    </article>`).join("");
}
function renderSubjects(){
  const grid=document.getElementById("subject-choice-grid");
  grid.innerHTML=subjects.map(s=>'<button class="subject-card subject-choice-card" data-subject-choice="'+s.id+'"><span class="subject-card-top"><span class="subject-symbol">'+s.icon+'</span><span class="subject-arrow">進入練習 →</span></span><strong>'+s.name+'</strong><small>'+s.desc+'</small></button>').join("");
  grid.querySelectorAll("[data-subject-choice]").forEach(btn=>btn.addEventListener("click",()=>startForSubject(btn.dataset.subjectChoice)));
}
function renderHome(){
  const grid=document.getElementById("subject-grid");
  grid.innerHTML=subjects.map(s=>`<button class="subject-card" data-subject="${s.id}"><span class="subject-card-top"><span class="subject-symbol">${s.icon}</span><span class="subject-arrow">↗</span></span><strong>${s.name}</strong><small>${s.desc}</small></button>`).join("");
  grid.querySelectorAll("[data-subject]").forEach(btn=>btn.addEventListener("click",()=>startForSubject(btn.dataset.subject)));
  const total=state.answers.length, correct=state.answers.filter(a=>a.correct).length;
  document.getElementById("home-answered").textContent=total;
  document.getElementById("home-accuracy").textContent=total?Math.round(correct/total*100)+"%":"0%";
  document.getElementById("home-favorites").textContent=state.favorites.length;
}
function startForSubject(id){selectedSubject=id;currentMode="practice";goPage("practice");setMode("practice");}
function initPractice(){
  document.querySelectorAll(".mode-button").forEach(btn=>btn.addEventListener("click",()=>setMode(btn.dataset.mode)));
  document.getElementById("back-to-subjects")?.addEventListener("click",()=>goPage("subjects"));
}
function setMode(mode){currentMode=mode;document.querySelectorAll(".mode-button").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));beginSession();}
function beginSession(){
  if(currentMode==="mock80"){
    const commonGroups=["90006","90007","90008","90009","90010"];
    const professional=questions.filter(q=>q.subject===selectedSubject && q.group==="professional");
    const common=commonGroups.map(group=>questions.filter(q=>q.group===group));
    const enough=professional.length>=48 && common.slice(0,4).every(list=>list.length>=4) && common[4].length>=16;
    if(!enough){activeQuestions=[];renderMockUnavailable();return;}
    activeQuestions=[...shuffle(professional).slice(0,48),...common.slice(0,4).flatMap(list=>shuffle(list).slice(0,4)),...shuffle(common[4]).slice(0,16)];
    activeQuestions=shuffle(activeQuestions);
  }else{
    const pool=questions.filter(q=>currentMode==="wrong"?state.wrong.includes(q.id):currentMode==="favorites"?state.favorites.includes(q.id):q.subject===selectedSubject);
    activeQuestions=currentMode==="mock"?shuffle(pool).slice(0,10):shuffle(pool);
  }
  questionIndex=0;selectedAnswer=null;answered=false;sessionCorrect=0;sessionDone=0;
  renderQuestion();
}
function renderMockUnavailable(){
  const area=document.getElementById("quiz-area");
  area.innerHTML='<div class="empty-state mock-unavailable"><strong>80 題模擬考題庫尚未備齊</strong><p>正式比例需要 48 題職類專業題、90006～90009 各 4 題，以及 90010 食品安全衛生及營養 16 題。目前四個職類的專業題庫已匯入，但 90006～90010 共用科目題庫尚未匯入，因此暫時無法依正式比例組成完整 80 題。</p><p>題庫補齊並核對後，這裡就能開始完整 80 題測驗。</p><button class="primary-button" id="back-subject">返回題目練習</button></div>';
  document.getElementById("back-subject").onclick=()=>setMode("practice");
}
function renderPractice(){
  document.getElementById("practice-subtitle").textContent=subjectName(selectedSubject)+"・選擇練習模式";
  document.querySelectorAll(".mode-button").forEach(b=>b.classList.toggle("active",b.dataset.mode===currentMode));
  if(!activeQuestions.length)beginSession();else renderQuestion();
}
function renderQuestion(){
  const area=document.getElementById("quiz-area");
  if(!activeQuestions.length){
    const msg=currentMode==="wrong"?"目前沒有待複習的錯題。":"這個分類目前沒有可練習的題目。";
    area.innerHTML=`<div class="empty-state"><strong>${msg}</strong><p>你可以切換其他職類或先完成幾題練習。</p><button class="primary-button" id="back-subject">回到職類練習</button></div>`;
    document.getElementById("back-subject").onclick=()=>setMode("practice");return;
  }
  if(questionIndex>=activeQuestions.length){renderResult();return;}
  const q=activeQuestions[questionIndex], total=activeQuestions.length;
  const tag=currentMode==="mock80"?"80 題丙級模擬考":currentMode==="mock"?"10 題練習測驗":currentMode==="wrong"?"錯題複習":currentMode==="favorites"?"收藏題目":"單題練習";
  const favorite=state.favorites.includes(q.id);
  area.innerHTML=`<article class="quiz-card">
    <div class="quiz-top"><span class="question-tag">${tag} · ${subjectName(q.subject)}</span><span class="question-count">${questionIndex+1} / ${total}</span></div>
    <div class="progress-track"><div class="progress-fill" style="width:${(questionIndex/total)*100}%"></div></div>
    <h2 class="question-text">${q.q}</h2>${q.imageData?`<img class="question-image" src="${q.imageData}" alt="官方題目附圖" loading="lazy">`:""}${q.imageMissing?`<p class="image-missing-note">本題含有原始附圖或圖片選項，圖片尚未匯入，暫時無法作答，請先略過此題。</p>`:""}
    <div class="options">${q.imageMissing?"":q.options.map((opt,i)=>{let cls="";if(answered&&i===q.answer)cls="correct";else if(answered&&i===selectedAnswer&&i!==q.answer)cls="incorrect";return `<button class="option ${cls}" data-answer="${i}" ${answered?"disabled":""}><span class="option-letter">${"ABCD"[i]}</span><span>${opt}</span></button>`;}).join("")}</div>
    ${answered?`<div class="explanation"><strong>${selectedAnswer===q.answer?"回答正確！":"再記住這個觀念"}</strong>${q.explain}</div>`:""}
    <div class="quiz-actions"><button class="secondary-button ${favorite?"saved":""}" id="favorite-btn">${favorite?"★ 已收藏":"☆ 收藏題目"}</button>${q.imageMissing?`<button class="primary-button" id="skip-btn">略過此題 →</button>`:answered?`<button class="primary-button" id="next-btn">${questionIndex===total-1?"查看結果":"下一題 →"}</button>`:"<span class='question-count'>選擇一個答案</span>"}</div>
  </article>`;
  area.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>chooseAnswer(Number(btn.dataset.answer))));
  document.getElementById("favorite-btn").onclick=()=>toggleFavorite(q.id);
  if(q.imageMissing)document.getElementById("skip-btn").onclick=nextQuestion;
  else if(answered)document.getElementById("next-btn").onclick=nextQuestion;
}
function chooseAnswer(index){
  if(answered)return;
  const q=activeQuestions[questionIndex];selectedAnswer=index;answered=true;
  const correct=index===q.answer;
  sessionDone++;if(correct)sessionCorrect++;
  state.answers.push({id:q.id,subject:q.subject,correct,answer:index,at:new Date().toISOString()});
  if(correct)state.wrong=state.wrong.filter(id=>id!==q.id);else if(!state.wrong.includes(q.id))state.wrong.push(q.id);
  saveState();renderQuestion();
}
function nextQuestion(){questionIndex++;selectedAnswer=null;answered=false;renderQuestion();}
function toggleFavorite(id){
  if(state.favorites.includes(id))state.favorites=state.favorites.filter(x=>x!==id);else state.favorites.push(id);
  saveState();renderQuestion();renderHome();
}
function renderResult(){
  const area=document.getElementById("quiz-area"),percent=sessionDone?Math.round(sessionCorrect/sessionDone*100):0;
  area.innerHTML=`<div class="result-card"><span class="eyebrow">SESSION COMPLETE</span><div class="result-score">${percent}<small style="font-size:20px">%</small></div><h2>本次練習完成</h2><p>答對 ${sessionCorrect} 題，共作答 ${sessionDone} 題。每次練習，都是往前一步。</p><button class="primary-button" id="retry-btn">再練習一次</button> <button class="secondary-button" id="records-btn">查看學習紀錄</button></div>`;
  document.getElementById("retry-btn").onclick=()=>beginSession();
  document.getElementById("records-btn").onclick=()=>goPage("records");
}
function renderRecords(){
  const total=state.answers.length,correct=state.answers.filter(a=>a.correct).length;
  document.getElementById("record-answered").textContent=total;
  document.getElementById("record-subject-count").textContent=subjects.filter(s=>state.answers.some(a=>a.subject===s.id)).length;
  document.getElementById("record-wrong").textContent=state.wrong.length;
  document.getElementById("subject-records").innerHTML=subjects.map(s=>{
    const list=state.answers.filter(a=>a.subject===s.id);
    const good=list.filter(a=>a.correct).length;
    const bad=list.length-good;
    const accuracy=list.length?Math.round(good/list.length*100):0;
    const errorRate=list.length?100-accuracy:0;
    return `<article class="subject-record-card">
      <div class="subject-record-heading"><strong>${s.name}</strong><span>${list.length} 次作答</span></div>
      <div class="subject-rate-grid">
        <div class="rate-item"><span>正確率</span><strong class="accuracy-rate">${list.length?accuracy+"%":"—"}</strong><small>答對 ${good} 次</small></div>
        <div class="rate-item"><span>錯誤率</span><strong class="error-rate">${list.length?errorRate+"%":"—"}</strong><small>答錯 ${bad} 次</small></div>
      </div>
      <div class="rate-bars" aria-label="正確率與錯誤率">
        <div class="accuracy-bar" style="width:${accuracy}%"></div>
        <div class="error-bar" style="width:${errorRate}%"></div>
      </div>
      ${list.length?"":'<small class="no-subject-data">尚無此職類的作答紀錄</small>'}
    </article>`;
  }).join("");
  const recent=[...state.answers].reverse().slice(0,12);
  document.getElementById("recent-records").innerHTML=recent.length?recent.map(a=>{
    const q=questions.find(q=>q.id===a.id);
    const itemLabel=q?.sourceGroup && q?.sourceNumber
      ? `${q.sourceGroup}・第 ${q.sourceNumber} 題`
      : q?.id ? `題目編號：${q.id}` : "題目來源資訊未提供";
    return `<div class="recent-item"><div>${q?.q||"題目"}<small>${subjectName(a.subject)} · ${itemLabel} · ${new Date(a.at).toLocaleString("zh-TW",{dateStyle:"short",timeStyle:"short"})}</small></div><span class="${a.correct?"result-good":"result-bad"}">${a.correct?"答對":"答錯"}</span></div>`;
  }).join(""):'<div class="empty-state"><strong>還沒有作答紀錄</strong><p>完成幾題練習後，這裡就會留下你的學習軌跡。</p></div>';
}
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>goPage(btn.dataset.page)));
document.getElementById("start-practice").addEventListener("click",()=>goPage("subjects"));
document.getElementById("clear-records").addEventListener("click",()=>{
  if(confirm("確定要清除所有作答紀錄、錯題與收藏嗎？此操作無法復原。")){
    state={answers:[],favorites:[],wrong:[]};saveState();renderRecords();renderHome();
  }
});
const installButton = document.getElementById("install-app");
const isIOSDevice = /iphone|ipad|ipod/i.test(navigator.userAgent);

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton?.classList.add("install-ready");
  if (installButton) installButton.innerHTML = '<span aria-hidden="true">↓</span> 下載 APP';
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (installButton) {
    installButton.textContent = "已安裝 APP";
    installButton.classList.remove("install-ready");
    installButton.disabled = true;
  }
});

installButton?.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice?.outcome === "accepted") {
      installButton.textContent = "安裝中…";
    }
    deferredInstallPrompt = null;
    return;
  }

  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) {
    alert("APP 已經安裝在這台裝置上了！");
  } else if (isIOSDevice) {
    alert("在 iPhone／iPad 安裝：\n1. 使用 Safari 開啟本網站\n2. 點選下方「分享」按鈕\n3. 選擇「加入主畫面」\n4. 點選「加入」即可。");
  } else {
    alert("目前瀏覽器尚未提供直接安裝功能。\n請使用 Chrome 或 Edge 開啟本網站，再從瀏覽器選單選擇「安裝應用程式」或「加到主畫面」。");
  }
});

initPractice();
renderHome();
renderSubjects();
renderRecords();