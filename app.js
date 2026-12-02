'use strict';
/* ================= 图标库（内联 SVG） ================= */
const svg = (p, extra='') => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${p}</svg>`;
const ICONS = {
  text: svg('<path d="M4 5h7M7.5 5v15M4 10h7M13 20l4-15 4 15M14.3 15h5.4"/>'),
  chat: svg('<path d="M21 12a8 8 0 0 1-11.5 7.2L3 21l1.8-6.5A8 8 0 1 1 21 12Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>'),
  camera: svg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/>'),
  doc: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>'),
  bookmark: svg('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 10 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 5.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 10a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>'),
  swap: svg('<path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/>'),
  mic: svg('<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>'),
  speaker: svg('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),
  trash: svg('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
  copy: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  star: svg('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>'),
  wand: svg('<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M3 21l9-9M12.2 6.2L11 5"/>'),
  upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'),
  download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
  send: svg('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4Z"/>'),
  file: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>'),
  x: svg('<path d="M18 6L6 18M6 6l12 12"/>')
};

/* ================= 语言数据 ================= */
const LANGS = [
  ['zh-CN','中文（简体）'],['zh-TW','中文（繁体）'],['en','English'],['ja','日本語'],['ko','한국어'],
  ['fr','Français'],['de','Deutsch'],['es','Español'],['pt','Português'],['ru','Русский'],
  ['it','Italiano'],['ar','العربية'],['hi','हिन्दी'],['th','ไทย'],['vi','Tiếng Việt'],
  ['id','Indonesia'],['ms','Melayu'],['tr','Türkçe'],['nl','Nederlands'],['pl','Polski'],
  ['sv','Svenska'],['uk','Українська'],['cs','Čeština'],['da','Dansk'],['fi','Suomi'],
  ['el','Ελληνικά'],['he','עברית'],['hu','Magyar'],['no','Norsk'],['ro','Română'],
  ['sk','Slovenčina'],['bg','Български'],['fa','فارسی'],['bn','বাংলা'],['ta','தமிழ்'],
  ['ur','اردو'],['fil','Filipino'],['ca','Català'],['sw','Kiswahili'],['km','ខ្មែរ'],['mn','Монгол']
];
const LANG_NAME = Object.fromEntries(LANGS);
const OCR_LANGS = [
  ['eng','English'],['chi_sim','中文（简体）'],['chi_tra','中文（繁体）'],['jpn','日本語'],['kor','한국어'],
  ['fra','Français'],['spa','Español'],['deu','Deutsch'],['rus','Русский'],['ita','Italiano'],
  ['por','Português'],['ara','العربية'],['hin','हिन्दी'],['tha','ไทย'],['vie','Tiếng Việt'],
  ['ind','Indonesia'],['nld','Nederlands'],['pol','Polski'],['tur','Türkçe'],['ukr','Українська']
];

/* ================= 状态与本地存储 ================= */
const LS = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v===null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
let settings = Object.assign({
  target:'zh-CN', engine:'auto', theme:'system',
  aiBase:'', aiKey:'', aiModel:'', autoTranslate:false
}, LS.get('fy_settings_v1', {}));
let history = LS.get('fy_history_v1', []);
let stars = LS.get('fy_stars_v1', []);
const saveSettings = () => LS.set('fy_settings_v1', settings);

/* ================= 工具函数 ================= */
const $ = id => document.getElementById(id);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
let toastTimer;
function toast(msg){
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  $('toastBox').appendChild(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 2600);
}
async function copyText(t){
  try{ await navigator.clipboard.writeText(t); toast('已复制到剪贴板'); }
  catch(e){
    const ta = document.createElement('textarea');
    ta.value = t; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); toast('已复制到剪贴板');
  }
}
/* 统一网络请求：默认 15 秒超时，避免接口卡死导致按钮永久禁用 */
const FETCH_TIMEOUT = 15000;
async function fetchWithTimeout(url, opts = {}, ms = FETCH_TIMEOUT){
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try{
    return await fetch(url, Object.assign({}, opts, { signal: ctrl.signal }));
  }catch(e){
    if(e && e.name === 'AbortError') throw new Error('请求超时（' + Math.round(ms / 1000) + ' 秒）');
    throw e;
  }finally{
    clearTimeout(timer);
  }
}
/* 离线横幅 */
function initOffline(){
  const sync = () => document.body.classList.toggle('offline', !navigator.onLine);
  window.addEventListener('online', sync);
  window.addEventListener('offline', sync);
  sync();
}
function fillSelect(sel, items, withAuto){
  sel.innerHTML = (withAuto ? '<option value="auto">检测语言</option>' : '') +
    items.map(([c,n]) => `<option value="${c}">${n}</option>`).join('');
}

/* ================= 本地语言检测（备用引擎不支持 auto 时使用） ================= */
const STOP = {
  en:['the','and','is','are','you','your','with','have','this','that','for','not','but','from','they','where','want','buy','ticket','station','will','would','it','its','my','me','their','our','if','then'],
  fr:['le','la','les','des','un','une','et','est','que','qui','dans','pour','avec','nous','vous','où','être','avoir','sur','ce','cette','aux','plus','tout','quand','comment','ils','fait'],
  de:['der','die','das','und','ist','ein','eine','nicht','mit','für','den','von','sich','auch'],
  es:['el','la','los','las','un','una','que','por','con','para','como','pero','del','muy','está','dónde','más','se','su','al','lo','hay','son','ser','yo','tú','él','porque','cuando','ya','todo'],
  pt:['uma','que','não','para','com','mais','dos','das','como','mas','aos','tem'],
  it:['gli','una','che','per','con','non','dei','nel','dal','alla','sono','anche','si','dove','più','della','delle','del','è','ho','ha','io','tu','noi','voi','loro','questo','quello','molto','bene'],
  nl:['het','een','dat','die','voor','niet','maar','met','van','zich','ook','bent'],
  sv:['och','det','är','ett','som','för','inte','till','med','den','har','eller'],
  pl:['jest','że','dla','jak','ale','nie','tak','przez','być','który','tego','się'],
  cs:['je','js','tak','ale','pro','ten','který','jako','byl','jsou','vše','mít'],
  da:['og','er','det','som','for','med','til','ikke','den','har','eller','blev'],
  fi:['ja','ole','ei','että','mutta','kuin','myös','oli','ovat','voi','vain','hän'],
  no:['og','er','det','som','for','med','til','ikke','den','har','eller','blev'],
  ro:['și','este','că','pentru','cu','nu','mai','ale','din','care','fost','sunt'],
  sk:['ale','pre','ako','bol','ktorý','som','svoj','alebo','medzi','všetko','mať'],
  ca:['els','una','que','per','amb','però','com','dels','molt','entre','estan','també'],
  tr:['ve','bir','için','ile','daha','ama','gibi','kadar','çok','bu','şu','değil'],
  id:['dan','yang','ini','itu','dari','untuk','dengan','tidak','ada','saya','kamu','akan'],
  ms:['dan','yang','ini','itu','dari','untuk','dengan','tidak','saya','awak','ada','pada'],
  fil:['ang','mga','ito','para','hindi','kung','kanyang','siya','isang','bilang','tayo','sila'],
  sw:['kwa','hiyo','hii','lakini','kama','kuwa','yake','wake','hili','vile','tena','kwamba'],
  vi:['và','của','một','những','cho','được','không','với','các','này','như','từ','ở','đâu','tôi','muốn','mua','vé','đến','thành','phố','gần','nhất','tàu','điện','ngầm','là','đã','sẽ','rất','chỉ','người','nhà','nước','có'],
  hu:['az','és','egy','nem','hogy','van','mint','csak','volt','még','amely','ezt']
};
function detectLatin(text){
  const words = text.toLowerCase().match(/[a-zà-ÿĀ-ž']+/g) || [];
  let best = 'en', bestScore = 0;
  for(const code of Object.keys(STOP)){
    let score = 0;
    for(const w of words) if(STOP[code].includes(w)) score++;
    if(score > bestScore){ bestScore = score; best = code; }
  }
  return best;
}
function detectLanguage(text){
  const s = text.slice(0, 800);
  if(/[\u3040-\u30ff\u31f0-\u31ff]/.test(s)) return 'ja';
  if(/[\uac00-\uD7AF\u1100-\u11FF]/.test(s)) return 'ko';
  if(/[\u0590-\u05FF]/.test(s)) return 'he';
  if(/[\u0E00-\u0E7F]/.test(s)) return 'th';
  if(/[\u1780-\u17FF]/.test(s)) return 'km';
  if(/[\u0900-\u097F]/.test(s)) return 'hi';
  if(/[\u0980-\u09FF]/.test(s)) return 'bn';
  if(/[\u0B80-\u0BFF]/.test(s)) return 'ta';
  if(/[\u0370-\u03FF]/.test(s)) return 'el';
  if(/[\u0400-\u04FF]/.test(s)){
    if(/[іїєґ]/.test(s)) return 'uk';
    if(/[өү]/.test(s)) return 'mn';
    return 'ru';
  }
  if(/[\u0600-\u06FF\u0750-\u077F]/.test(s)){
    if(/[پچژگ]/.test(s)) return 'fa';
    if(/[ٹڈڑ]/.test(s)) return 'ur';
    return 'ar';
  }
  if(/[\u4E00-\u9FFF]/.test(s)){
    let c = 0;
    for(const ch of '繁體國語臺灣說學時點書車長門東買賣開關') if(s.includes(ch)) c++;
    return c >= 2 ? 'zh-TW' : 'zh-CN';
  }
  if(/[A-Za-z]/.test(s)) return detectLatin(s);
  return 'en';
}

/* ================= 翻译引擎 ================= */
async function googleTranslate(text, sl, tl){
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&dt=t'
    + '&sl=' + encodeURIComponent(sl) + '&tl=' + encodeURIComponent(tl)
    + '&q=' + encodeURIComponent(text);
  const r = await fetchWithTimeout(url, {}, 10000);
  if(!r.ok) throw new Error('Google HTTP ' + r.status);
  const d = await r.json();
  return { text: d[0].map(x => x[0]).join(''), detected: d[2] || sl, engine:'Google' };
}
async function myMemoryTranslate(text, sl, tl){
  const url = 'https://api.mymemory.translated.net/get?langpair='
    + encodeURIComponent(sl) + '|' + encodeURIComponent(tl) + '&q=' + encodeURIComponent(text);
  const r = await fetchWithTimeout(url, {}, 10000);
  if(!r.ok) throw new Error('MyMemory HTTP ' + r.status);
  const d = await r.json();
  if(d.responseStatus && String(d.responseStatus) !== '200') throw new Error('MyMemory：' + (d.responseDetails || d.responseStatus));
  const mmText = d.responseData && d.responseData.translatedText;
  if(!mmText) throw new Error('MyMemory 无结果');
  if(/INVALID SOURCE LANGUAGE/i.test(String(mmText))) throw new Error('MyMemory 不支持该语言对');
  return { text: mmText, detected: sl, engine:'MyMemory' };
}
async function aiTranslate(text, sl, tl){
  if(!settings.aiBase || !settings.aiKey || !settings.aiModel) throw new Error('未配置 AI 接口');
  if(!/^https:\/\//i.test(settings.aiBase) && !/^http:\/\/(localhost|127\.0\.0\.1)/i.test(settings.aiBase)) throw new Error('AI 接口地址必须使用 https');
  const sys = 'You are a professional translator. Translate the user text into ' + LANG_NAME[tl]
    + '. Output ONLY the translation, no explanations.';
  const r = await fetchWithTimeout(settings.aiBase.replace(/\/+$/,'') + '/chat/completions', {
    method:'POST', headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer ' + settings.aiKey },
    body: JSON.stringify({ model:settings.aiModel, temperature:0.2,
      messages:[{role:'system',content:sys},{role:'user',content:text}] })
  });
  if(!r.ok) throw new Error('AI HTTP ' + r.status);
  const d = await r.json();
  return { text: d.choices[0].message.content.trim(), detected: sl, engine:settings.aiModel };
}
/* 是否配置了可用的 AI 接口 */
function aiReady(){ return !!(settings.aiBase && settings.aiKey && settings.aiModel); }
/* 一次请求翻译多条释义：保持编号，逐行返回 */
async function aiTranslateList(items, tl){
  if(!aiReady()) throw new Error('未配置 AI 接口');
  const sys = 'You are a professional dictionary editor. Translate each numbered English definition into ' +
    (LANG_NAME[tl] || tl) + '. Keep the same numbering, output exactly ' + items.length +
    ' lines, one definition per line, no extra commentary.';
  const user = items.map((t, i) => (i + 1) + '. ' + t).join('\n');
  const r = await fetchWithTimeout(settings.aiBase.replace(/\/+$/,'') + '/chat/completions', {
    method:'POST',
    headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer ' + settings.aiKey },
    body: JSON.stringify({ model: settings.aiModel, temperature: 0.2,
      messages: [{ role:'system', content: sys }, { role:'user', content: user }] })
  }, 30000);
  if(!r.ok) throw new Error('AI HTTP ' + r.status);
  const d = await r.json();
  const content = d.choices[0].message.content.trim();
  const lines = content.split(/\n+/)
    .map(s => s.replace(/^\s*[-*]?\s*\d+[.、)）]\s*/, '').trim())
    .filter(Boolean);
  if(lines.length !== items.length) throw new Error('AI 返回条数不符');
  return lines;
}
/* 译文本地缓存：同一文本重复查询直接秒回 */
const CACHE_KEY = 'fy_cache_v1';
let cache = LS.get(CACHE_KEY, {});
/* Google 失败后冷却 60 秒，避免每次翻译都等它超时 */
let googleFailAt = 0;
function cacheKey(sl, tl, text){ return sl + '||' + tl + '||' + text; }
/* 结果明显异常：目标中文却返回纯拉丁字母、或接口错误文案 */
function suspicious(src, dst, tl){
  const d = String(dst == null ? '' : dst).trim();
  if(!d) return true;
  if(/INVALID SOURCE LANGUAGE|IS NOT VALID/i.test(d)) return true;
  if(String(tl).indexOf('zh') === 0){
    const s = String(src).trim();
    const srcCJK = /[\u4e00-\u9fff]/.test(s);
    const dstCJK = /[\u4e00-\u9fff]/.test(d);
    const singleToken = /^[A-Za-z][A-Za-z'-]*$/.test(s) && /^[A-Za-z][A-Za-z'-]*$/.test(d);
    if(!srcCJK && !dstCJK && singleToken && d.toLowerCase() !== s.toLowerCase()) return true;
  }
  return false;
}
function cachePut(sl, tl, text, res){
  cache[cacheKey(sl, tl, text)] = { dst:res.text, engine:res.engine, detected:res.detected, ts:Date.now() };
  const keys = Object.keys(cache);
  if(keys.length > 200){
    keys.sort((a,b) => cache[a].ts - cache[b].ts);
    for(let i=0;i<keys.length-200;i++) delete cache[keys[i]];
  }
  LS.set(CACHE_KEY, cache);
}
/* 直连指定引擎（双引擎对比用，不经过降级链） */
async function engineTranslate(key, text, sl, tl){
  if(key === 'google') return googleTranslate(text, sl, tl);
  if(key === 'mymemory'){
    const detected = sl === 'auto' ? detectLanguage(text) : sl;
    return myMemoryTranslate(text, detected, tl);
  }
  if(key === 'ai') return aiTranslate(text, sl, tl);
  throw new Error('未知引擎');
}
async function translate(text, sl, tl){
  if(!text || !text.trim()) throw new Error('内容为空');
  if(!navigator.onLine) throw new Error('当前无网络连接');
  const ck = cacheKey(sl, tl, text);
  if(cache[ck]){
    const c = cache[ck];
    if(suspicious(text, c.dst, tl)){ delete cache[ck]; }
    else return { text:c.dst, engine:c.engine, detected:c.detected, cached:true };
  }
  let detected = sl === 'auto' ? detectLanguage(text) : sl;
  const engines = {
    google: [googleTranslate], mymemory: [myMemoryTranslate], ai: [aiTranslate],
    auto: [googleTranslate, myMemoryTranslate]
  }[settings.engine] || [googleTranslate, myMemoryTranslate];
  let lastErr;
  for(const eng of engines){
    if(eng === googleTranslate && Date.now() - googleFailAt < 60000){
      lastErr = new Error('Google 暂不可用（冷却中）');
      continue;
    }
    try{
      const useSl = eng === googleTranslate ? sl : detected;
      const res = await eng(text, useSl, tl);
      if(suspicious(text, res.text, tl)) throw new Error('结果异常（' + res.engine + '）');
      if(eng === googleTranslate) googleFailAt = 0;
      if(sl === 'auto' && res.detected && res.detected !== 'auto') detected = res.detected;
      const out = { ...res, detected };
      cachePut(sl, tl, text, out);
      return out;
    }catch(e){
      if(eng === googleTranslate) googleFailAt = Date.now();
      lastErr = e;
    }
  }
  throw lastErr || new Error('所有引擎均失败');
}
/* 长文本分块：按段落、句子边界切，不超过 max 字符 */
function splitChunks(text, max=1500){
  const paras = text.split(/\n+/);
  const chunks = []; let cur = '';
  const push = s => {
    if((cur + s).length > max && cur){ chunks.push(cur); cur = ''; }
    cur += s;
  };
  for(const p of paras){
    if(p.length > max){
      const sents = p.match(/[^.!?。！？；]+[.!?。！？；]?\s*/g) || [p];
      for(const s of sents){
        if(s.length > max){ for(let i=0;i<s.length;i+=max) push(s.slice(i,i+max)); }
        else push(s);
      }
    }else push(p + '\n');
    if(cur.length >= max){ chunks.push(cur); cur=''; }
  }
  if(cur.trim()) chunks.push(cur);
  return chunks;
}
/* 有限并发：3 路并行，顺序保序 */
async function mapLimit(items, limit, fn){
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while(true){
      const i = next++;
      if(i >= items.length) return;
      out[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}
async function translateLong(text, sl, tl, onProgress){
  const chunks = splitChunks(text);
  let done = 0;
  return mapLimit(chunks, 3, async c => {
    const t = c.trim();
    const r = await translate(t, sl, tl);
    done++;
    if(onProgress) onProgress(done / chunks.length);
    return { src: t, dst: r.text };
  });
}

/* ================= 语音朗读与识别 ================= */
function speak(text, lang){
  if(!('speechSynthesis' in window)){ toast('当前浏览器不支持语音朗读'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  const voices = speechSynthesis.getVoices();
  const v = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase().slice(0,2)))
         || voices.find(v => v.lang === lang);
  if(v) u.voice = v;
  u.rate = 1;
  speechSynthesis.speak(u);
}
function makeRecognizer(lang, handlers){
  const RC = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!RC){ toast('当前浏览器不支持语音识别，请用 Chrome/Edge'); return null; }
  const rec = new RC();
  rec.lang = lang; rec.interimResults = true; rec.continuous = false;
  rec.onresult = e => {
    let interim = '', final = '';
    for(let i=e.resultIndex;i<e.results.length;i++){
      if(e.results[i].isFinal) final += e.results[i][0].transcript;
      else interim += e.results[i][0].transcript;
    }
    if(interim && handlers.onInterim) handlers.onInterim(interim);
    if(final && handlers.onFinal) handlers.onFinal(final.trim());
  };
  rec.onerror = e => { if(handlers.onError) handlers.onError(e.error); };
  rec.onend = () => { if(handlers.onEnd) handlers.onEnd(); };
  return rec;
}

/* ================= 静态文案与图标注入 ================= */
function injectStatic(){
  $('tab-text').innerHTML = ICONS.text + '文本翻译';
  $('tab-talk').innerHTML = ICONS.chat + '对话';
  $('tab-camera').innerHTML = ICONS.camera + '拍照';
  $('tab-doc').innerHTML = ICONS.doc + '文档';
  $('tab-saved').innerHTML = ICONS.bookmark + '收藏';
  $('tab-mydict').innerHTML = ICONS.doc + '我的词典';
  $('settingBtn').innerHTML = ICONS.gear;
  $('swapLang').innerHTML = ICONS.swap;
  $('textMic').innerHTML = ICONS.mic;
  $('textSpeakSrc').innerHTML = ICONS.speaker;
  $('textClear').innerHTML = ICONS.trash;
  $('textSpeakDst').innerHTML = ICONS.speaker;
  $('textCopy').innerHTML = ICONS.copy;
  $('textStar').innerHTML = ICONS.star;
  $('textPolish').innerHTML = ICONS.wand;
  $('colASpeak').innerHTML = ICONS.speaker;
  $('colACopy').innerHTML = ICONS.copy;
  $('colBSpeak').innerHTML = ICONS.speaker;
  $('colBCopy').innerHTML = ICONS.copy;
  $('camTitle').innerHTML = ICONS.camera + '拍照翻译';
  $('camIcon').innerHTML = '<svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>';
  $('ocrTitle').innerHTML = ICONS.doc + '识别与翻译';
  $('docTitle').innerHTML = ICONS.doc + '文档翻译';
  $('docIcon').innerHTML = '<svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>';
  $('docResultTitle').innerHTML = ICONS.doc + '翻译结果';
  $('micA').innerHTML = ICONS.mic;
  $('micB').innerHTML = ICONS.mic;
  $('subStar').textContent = '收藏夹';
  $('subHistory').textContent = '历史记录';
  $('settingTitle').innerHTML = ICONS.gear + '设置';
  $('polishTitle').innerHTML = ICONS.wand + 'AI 润色';
}

/* ================= 路由 ================= */
function go(route){
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.route === route));
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + route));
  if(location.hash !== '#/' + route) location.hash = '#/' + route;
}
function bindRouter(){
  $('tabs').addEventListener('click', e => {
    const b = e.target.closest('.tab');
    if(b) go(b.dataset.route);
  });
  const r = (location.hash || '').replace('#/','');
  if(['text','talk','camera','doc','saved','mydict'].includes(r)) go(r);
}

/* ================= 主题 ================= */
function applyTheme(){
  const dark = settings.theme === 'dark'
    || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  $('themeBtn').innerHTML = dark ? ICONS.sun : ICONS.moon;
}

/* ================= 文本翻译视图 ================= */
let lastResult = null;
let lastResultB = null;
let compareOn = false;
let inputDebounce;
/* 清理从 PDF / 网页复制带来的硬换行、断行空格与重复空白 */
function cleanPasted(text){
  return text.replace(/\r/g, '')
    .split(/\n\s*\n/)
    .map(p => p.replace(/\s*\n\s*/g, ' ').replace(/[ \t]{2,}/g, ' ').trim())
    .filter(Boolean)
    .join('\n\n');
}
function initTextView(){
  fillSelect($('textSourceLang'), LANGS, true);
  fillSelect($('textTargetLang'), LANGS, false);
  $('textSourceLang').value = 'auto';
  $('textTargetLang').value = settings.target;
  if(settings.autoTranslate) $('autoSwitch').classList.add('on');

  $('textInput').addEventListener('input', () => {
    $('charCount').textContent = $('textInput').value.length + ' 字';
    clearTimeout(inputDebounce);
    if(settings.autoTranslate && $('textInput').value.trim())
      inputDebounce = setTimeout(doTextTranslate, 650);
  });
  $('translateBtn').addEventListener('click', doTextTranslate);
  $('autoSwitch').addEventListener('click', () => {
    settings.autoTranslate = !settings.autoTranslate;
    $('autoSwitch').classList.toggle('on', settings.autoTranslate);
    saveSettings();
  });
  $('compareSwitch').addEventListener('click', () => {
    compareOn = !compareOn;
    $('compareSwitch').classList.toggle('on', compareOn);
    $('colBWrap').hidden = !compareOn;
    if(!compareOn){
      $('textOutputB').innerHTML = '<span class="result-placeholder">对照译文将显示在这里</span>';
      lastResultB = null;
    }
  });
  $('textInput').addEventListener('paste', e => {
    const text = (e.clipboardData || window.clipboardData).getData('text');
    if(!text) return;
    e.preventDefault();
    const cleaned = cleanPasted(text);
    $('textInput').value = cleaned;
    $('charCount').textContent = cleaned.length + ' 字';
    clearTimeout(inputDebounce);
    doTextTranslate();
  });
  document.addEventListener('keydown', e => {
    if((e.ctrlKey || e.metaKey) && e.key === 'Enter' && $('view-text').classList.contains('active')){
      e.preventDefault(); doTextTranslate();
    }
  });
  $('colACopy').addEventListener('click', () => lastResult && copyText(lastResult.dst));
  $('colASpeak').addEventListener('click', () => lastResult && speak(lastResult.dst, lastResult.tl));
  $('colBCopy').addEventListener('click', () => lastResultB && copyText(lastResultB.dst));
  $('colBSpeak').addEventListener('click', () => lastResultB && speak(lastResultB.dst, lastResultB.tl));
  $('swapLang').addEventListener('click', () => {
    const s = $('textSourceLang').value, t = $('textTargetLang').value;
    $('textSourceLang').value = t;
    $('textTargetLang').value = s === 'auto' ? settings.target : s;
    if(lastResult){ $('textInput').value = lastResult.dst; doTextTranslate(); }
  });
  $('textClear').addEventListener('click', () => {
    $('textInput').value = ''; $('textOutput').innerHTML = '<span class="result-placeholder">译文将显示在这里</span>';
    $('textOutputB').innerHTML = '<span class="result-placeholder">对照译文将显示在这里</span>';
    $('charCount').textContent = '0 字'; lastResult = null; lastResultB = null; $('dictCard').style.display = 'none';
  });
  $('textCopy').addEventListener('click', () => lastResult && copyText(lastResult.dst));
  $('textSpeakSrc').addEventListener('click', () => {
    const t = $('textInput').value; if(t) speak(t, $('textSourceLang').value === 'auto' ? (lastResult && lastResult.detected || 'zh-CN') : $('textSourceLang').value);
  });
  $('textSpeakDst').addEventListener('click', () => lastResult && speak(lastResult.dst, lastResult.tl));
  $('textMic').addEventListener('click', () => startTextMic());
  $('textStar').addEventListener('click', starCurrent);
  $('textPolish').addEventListener('click', openPolish);
}
async function doTextTranslate(){
  const src = $('textInput').value.trim();
  if(!src){ toast('请先输入要翻译的内容'); return; }
  const sl = $('textSourceLang').value, tl = $('textTargetLang').value;
  $('translateBtn').disabled = true;
  if(!compareOn) $('textOutput').textContent = '翻译中…';
  try{
    if(compareOn){ await doCompare(src, sl, tl); }
    else if(src.length > 600){
      $('textOutput').textContent = '翻译中…';
      const chunks = splitChunks(src);
      let done = 0;
      const results = await mapLimit(chunks, 3, async c => {
        const r = await translate(c.trim(), sl, tl);
        done++;
        $('textEngine').textContent = '翻译中 ' + done + '/' + chunks.length;
        return r;
      });
      const text = results.map(r => r.text).join('\n').trim();
      const first = results[0] || { detected: sl, engine: 'Google' };
      lastResult = { src, sl, tl, dst: text, detected: first.detected, engine: first.engine };
      $('textOutput').textContent = text;
      $('colALabel').textContent = '译文';
      $('textEngine').textContent = '引擎：' + first.engine + ' · ' + chunks.length + ' 段并行';
      addHistory(lastResult);
      lookupDictionary(src, first.detected);
    }
    else{
      const r = await translate(src, sl, tl);
      lastResult = { src, sl, tl, dst:r.text, detected:r.detected, engine:r.engine };
      $('textOutput').textContent = r.text;
      $('colALabel').textContent = r.engine;
      $('textEngine').textContent = '引擎：' + r.engine + (r.engine === 'MyMemory' ? '（备用，质量较低）' : '') + (r.cached ? ' · 缓存' : '') + (sl === 'auto' ? ' · 检测到 ' + (LANG_NAME[r.detected] || r.detected) : '');
      addHistory(lastResult);
      lookupDictionary(src, r.detected);
    }
  }catch(e){
    toast('翻译失败：' + e.message);
    if(lastResult){ $('textOutput').textContent = lastResult.dst; }
    else { $('textOutput').innerHTML = '<span class="result-placeholder">译文将显示在这里</span>'; }
  }
  finally{ $('translateBtn').disabled = false; }
}
function renderCol(boxId, labelId, res, err){
  if(err || !res){
    $(boxId).innerHTML = '<span class="result-placeholder">该引擎不可用：' + escapeHTML((err && err.message) || '无结果') + '</span>';
    $(labelId).textContent = '对照引擎';
    return;
  }
  $(boxId).textContent = res.text;
  $(labelId).textContent = res.engine;
}
async function doCompare(src, sl, tl){
  const [rG, rM] = await Promise.allSettled([
    engineTranslate('google', src, sl, tl),
    engineTranslate('mymemory', src, sl, tl)
  ]);
  let a = null, b = null;
  if(rG.status === 'fulfilled'){
    a = rG.value;
    if(rM.status === 'fulfilled') b = rM.value;
  }else if(rM.status === 'fulfilled'){
    a = rM.value;
  }
  if(a){
    lastResult = { src, sl, tl, dst:a.text, detected:a.detected, engine:a.engine };
    cachePut(sl, tl, src, a);
  }else{ lastResult = null; }
  if(b){
    lastResultB = { src, sl, tl, dst:b.text, detected:b.detected, engine:b.engine };
  }else{ lastResultB = null; }
  renderCol('textOutput', 'colALabel', a, rG.status === 'rejected' && rM.status === 'rejected' ? (rG.reason || rM.reason) : null);
  renderCol('textOutputB', 'colBLabel', b, rM.status === 'rejected' ? rM.reason : null);
  if(lastResult){ addHistory(lastResult); lookupDictionary(src, lastResult.detected); }
  $('textEngine').textContent = '对比：' + (lastResult ? lastResult.engine : '谷歌/MyMemory 均不可用') +
    ' / ' + (lastResultB ? lastResultB.engine : '另一引擎不可用');
}
function startTextMic(){
  const lang = $('textSourceLang').value === 'auto' ? (navigator.language || 'zh-CN') : $('textSourceLang').value;
  const rec = makeRecognizer(lang, {
    onInterim: t => { $('textInput').dataset.talking = t; },
    onFinal: t => {
      $('textInput').value = ($('textInput').value ? $('textInput').value + ' ' : '') + t;
      $('charCount').textContent = $('textInput').value.length + ' 字';
      doTextTranslate();
    },
    onEnd: () => { $('textMic').classList.remove('on'); },
    onError: () => { $('textMic').classList.remove('on'); toast('语音识别失败，请检查麦克风权限'); }
  });
  if(rec){ $('textMic').classList.add('on'); rec.start(); }
}
function starCurrent(){
  if(!lastResult){ toast('暂无可收藏的译文'); return; }
  if(stars.some(x => x.src === lastResult.src && x.tl === lastResult.tl)){ toast('该条已在收藏夹中'); return; }
  stars.unshift({ id:uid(), ...lastResult, ts:Date.now() });
  LS.set('fy_stars_v1', stars);
  toast('已加入收藏夹');
}
/* 英文单词词典（学习场景） */
let dictSeq = 0;
async function lookupDictionary(src, detected){
  const word = src.trim();
  if(!/^[a-zA-Z][a-zA-Z'-]{0,30}$/.test(word) || (detected && detected !== 'en')){
    $('dictCard').style.display = 'none'; return;
  }
  const seq = ++dictSeq;
  try{
    const r = await fetchWithTimeout('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word.toLowerCase()));
    if(!r.ok){ $('dictCard').style.display = 'none'; return; }
    const d = await r.json();
    const e = d[0];
    const wantZh = String(settings.target).indexOf('zh') === 0;
    let n = 0;
    $('dictTitle').innerHTML = ICONS.bookmark + '词典释义' +
      (wantZh ? ' <span class="dict-hint" id="dictHint">' + (aiReady() ? 'AI 译文中…' : '译文中…') + '</span>' : '');
    $('dictBody').innerHTML = '<div class="dict-word">' + escapeHTML(e.word) +
      (e.phonetic ? ' <span style="font-size:13px;color:var(--muted);font-weight:400">' + escapeHTML(e.phonetic) + '</span>' : '') + '</div>' +
      e.meanings.slice(0,3).map(m =>
        '<div style="margin-top:8px"><span class="dict-pos">' + escapeHTML(m.partOfSpeech) + '</span><ol class="dict-def">' +
        m.definitions.slice(0,2).map(df => {
          const i = n++;
          return '<li><span data-def="' + i + '">' + escapeHTML(df.definition) + '</span>' +
            (df.example ? ' <span style="color:var(--muted)">例：' + escapeHTML(df.example) + '</span>' : '') + '</li>';
        }).join('') +
        '</ol></div>').join('');
    $('dictCard').style.display = '';
    if(!wantZh) return;
    const nodes = Array.from($('dictBody').querySelectorAll('[data-def]'));
    const hint = $('dictHint');
    if(aiReady()){
      try{
        const zh = await aiTranslateList(nodes.map(n => n.textContent), settings.target);
        if(seq === dictSeq) nodes.forEach((n, i) => { if(n.isConnected) n.textContent = zh[i]; });
        if(seq === dictSeq && hint && hint.isConnected) hint.remove();
        return;
      }catch(err){ /* 回退到逐条翻译 */ }
    }
    let left = nodes.length;
    mapLimit(nodes, 2, async node => {
      const en = node.textContent;
      try{
        const rr = await translate(en, 'en', settings.target);
        if(seq === dictSeq && node.isConnected) node.textContent = rr.text.trim();
      }catch(err){}
      left--;
      if(left <= 0 && seq === dictSeq && hint && hint.isConnected) hint.remove();
    });
  }catch(e){ $('dictCard').style.display = 'none'; }
}

/* ================= 历史记录 ================= */
function addHistory(item){
  if(history[0] && history[0].src === item.src && history[0].tl === item.tl) return;
  history.unshift({ id:uid(), src:item.src, dst:item.dst, sl:item.sl, tl:item.tl, ts:Date.now() });
  history = history.slice(0,50);
  LS.set('fy_history_v1', history);
}

/* ================= 外部脚本动态加载 ================= */
/* SRI 哈希：运行 sri.ps1 生成后填入；留空则跳过完整性校验 */
const SRI = {
  tesseract: 'sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F',
  tesseractFallback: 'sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F',
  mammoth: 'sha384-/cXAMbzovUIKbBERjPmR3SnPTh8siWr5lsvFYj1Uq4XP0yaJUZJmsh0YXyGv5P0y',
  mammothFallback: 'sha384-/cXAMbzovUIKbBERjPmR3SnPTh8siWr5lsvFYj1Uq4XP0yaJUZJmsh0YXyGv5P0y',
  pdfjs: 'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e',
  pdfjsFallback: 'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e',
};
function loadScript(src, integrity){
  return new Promise((res, rej) => {
    if(document.querySelector('script[src="' + src + '"]')) return res();
    const s = document.createElement('script');
    s.src = src;
    if(integrity){ s.integrity = integrity; s.crossOrigin = 'anonymous'; }
    s.onload = res;
    s.onerror = () => rej(new Error('加载失败 ' + src));
    document.head.appendChild(s);
  });
}
async function loadLib(primary, fallback, integrityPrimary, integrityFallback){
  try{ await loadScript(primary, integrityPrimary); }
  catch(e){ await loadScript(fallback, integrityFallback); }
}

/* ================= 对话翻译视图 ================= */
let talkList = [];
let activeRec = null;
function initTalkView(){
  fillSelect($('talkLangA'), LANGS, false);
  fillSelect($('talkLangB'), LANGS, false);
  $('talkLangA').value = 'zh-CN';
  $('talkLangB').value = 'en';
  $('micA').addEventListener('click', () => startTalkRec('me'));
  $('micB').addEventListener('click', () => startTalkRec('other'));
  $('talkClear').addEventListener('click', () => {
    talkList = []; renderTalk(); toast('对话已清空');
  });
  $('talkExport').addEventListener('click', exportTalk);
  $('talkManual').addEventListener('keydown', async e => {
    if(e.key !== 'Enter') return;
    const text = $('talkManual').value.trim();
    if(!text) return;
    $('talkManual').value = '';
    await handleTalkUtter('me', text);
  });
}
function renderTalk(){
  const box = $('transcript');
  if(!talkList.length){ box.innerHTML = '<div class="empty">点击下方麦克风，开始面对面双语对话</div>'; return; }
  box.innerHTML = talkList.map(b =>
    '<div class="bubble ' + b.who + '"><div class="src">' + escapeHTML(b.src) + '</div>' +
    '<div class="dst">' + ICONS.speaker.replace('width="20" height="20"','width="15" height="15"') + '<span>' + escapeHTML(b.dst) + '</span></div></div>').join('');
  box.scrollTop = box.scrollHeight;
}
async function handleTalkUtter(who, text){
  const from = who === 'me' ? $('talkLangA').value : $('talkLangB').value;
  const to = who === 'me' ? $('talkLangB').value : $('talkLangA').value;
  try{
    const r = await translate(text, from, to);
    talkList.push({ who, src:text, dst:r.text });
    renderTalk();
    speak(r.text, to);
  }catch(e){ toast('翻译失败：' + e.message); }
}
function startTalkRec(who){
  if(activeRec){ try{ activeRec.stop(); }catch(e){} }
  const lang = who === 'me' ? $('talkLangA').value : $('talkLangB').value;
  const btn = who === 'me' ? $('micA') : $('micB');
  const rec = makeRecognizer(lang, {
    onFinal: async t => { await handleTalkUtter(who, t); },
    onEnd: () => { btn.classList.remove('listening'); activeRec = null; },
    onError: err => {
      btn.classList.remove('listening');
      toast(err === 'not-allowed' ? '请允许使用麦克风' : '语音识别失败');
    }
  });
  if(!rec) return;
  activeRec = rec;
  btn.classList.add('listening');
  rec.start();
}
function exportTalk(){
  if(!talkList.length){ toast('暂无对话可导出'); return; }
  const txt = talkList.map(b =>
    (b.who === 'me' ? '【我】' : '【对方】') + b.src + '\n译文：' + b.dst).join('\n\n');
  downloadBlob(txt, '对话记录.txt', 'text/plain');
}

/* ================= 拍照翻译视图 ================= */
let camImageFile = null;
function initCameraView(){
  fillSelect($('ocrLang'), OCR_LANGS, false);
  fillSelect($('camTargetLang'), LANGS, false);
  $('ocrLang').value = 'eng';
  $('camTargetLang').value = settings.target;
  const dz = $('camDrop'), fi = $('camFile');
  dz.addEventListener('click', () => fi.click());
  fi.addEventListener('change', () => fi.files[0] && loadCamImage(fi.files[0]));
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('drag'));
  dz.addEventListener('drop', e => {
    e.preventDefault(); dz.classList.remove('drag');
    if(e.dataTransfer.files[0]) loadCamImage(e.dataTransfer.files[0]);
  });
  $('ocrBtn').addEventListener('click', runOCR);
  $('camTranslateBtn').addEventListener('click', runCamTranslate);
}
function loadCamImage(file){
  if(!file.type.startsWith('image/')){ toast('请选择图片文件'); return; }
  camImageFile = file;
  const img = $('camPreview');
  img.src = URL.createObjectURL(file);
  img.style.display = 'block';
  $('ocrResultCard').style.display = 'none';
}
async function runOCR(){
  if(!camImageFile){ toast('请先选择图片'); return; }
  const btn = $('ocrBtn');
  if(btn.disabled) return;
  const oldText = btn.textContent;
  btn.disabled = true;
  $('ocrProgress').style.display = '';
  const bar = $('ocrProgress').firstElementChild;
  bar.style.width = '0%';
  let worker = null;
  try{
    btn.textContent = '正在加载 OCR 引擎…';
    await loadLib(
      'https://fastly.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js',
      SRI.tesseract, SRI.tesseractFallback
    );
    btn.textContent = '正在准备语言包…';
    const lang = $('ocrLang').value;
    worker = await Tesseract.createWorker(lang, 1, {
      langPath: 'https://tessdata.projectnaptha.com/4.0.0',
      logger: m => {
        if(m.status === 'recognizing text') bar.style.width = Math.round(m.progress*100) + '%';
        else if(bar.style.width === '0%' || !bar.style.width) bar.style.width = '8%';
      }
    });
    btn.textContent = '识别中…';
    const { data } = await worker.recognize(camImageFile);
    if(!data.text.trim()){ toast('未识别到文字，可换用更清晰的图片'); return; }
    $('ocrResultCard').style.display = '';
    $('ocrText').textContent = data.text.trim();
    bar.style.width = '100%';
  }catch(e){ toast('文字识别失败：' + e.message); }
  finally{
    if(worker){ try{ await worker.terminate(); }catch(e){} }
    btn.textContent = oldText;
    btn.disabled = false;
  }
}
async function runCamTranslate(){
  const src = $('ocrText').textContent.trim();
  if(!src){ toast('没有可翻译的文字'); return; }
  const tl = $('camTargetLang').value;
  try{
    let dst;
    if(src.length > 1500){
      const pairs = await translateLong(src, 'auto', tl);
      dst = pairs.map(p => p.dst).join('\n');
    }else{
      const r = await translate(src, 'auto', tl);
      dst = r.text;
    }
    const box = $('camResult');
    box.style.display = 'block';
    box.innerHTML = '<div class="o" style="color:var(--muted)">原文：' + escapeHTML(src) + '</div><div style="margin-top:8px">译文：' + escapeHTML(dst) + '</div>';
  }catch(e){ toast('翻译失败：' + e.message); }
}

/* ================= 文档翻译视图 ================= */
let docFile = null, docPairs = [];
function initDocView(){
  fillSelect($('docTargetLang'), LANGS, false);
  $('docTargetLang').value = settings.target;
  const dz = $('docDrop'), fi = $('docFile');
  dz.addEventListener('click', () => fi.click());
  fi.addEventListener('change', () => fi.files[0] && loadDocFile(fi.files[0]));
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('drag'));
  dz.addEventListener('drop', e => {
    e.preventDefault(); dz.classList.remove('drag');
    if(e.dataTransfer.files[0]) loadDocFile(e.dataTransfer.files[0]);
  });
  $('docBilingual').addEventListener('click', () => {
    $('docBilingual').classList.toggle('on');
    if(docPairs.length) renderDocResult();
  });
  $('docTranslateBtn').addEventListener('click', runDocTranslate);
  $('docCopy').addEventListener('click', () => copyText(docPairs.map(p => p.dst).join('\n')));
  $('docDownloadTxt').addEventListener('click', () =>
    downloadBlob(buildDocText(false), '翻译结果.txt', 'text/plain'));
  $('docDownloadMd').addEventListener('click', () =>
    downloadBlob(buildDocText(true), '翻译结果.md', 'text/markdown'));
}
async function loadDocFile(file){
  docFile = file; docPairs = [];
  $('docResultCard').style.display = 'none';
  $('docFileInfo').textContent = '已选择：' + file.name + '（' + (file.size/1024).toFixed(1) + ' KB），正在读取……';
  try{
    const ext = file.name.split('.').pop().toLowerCase();
    let text = '';
    if(['txt','md','srt'].includes(ext)){
      text = await new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result); fr.onerror = rej;
        fr.readAsText(file, 'utf-8');
      });
    }else if(ext === 'docx'){
      await loadLib(
        'https://fastly.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js',
        SRI.mammoth, SRI.mammothFallback
      );
      const buf = await file.arrayBuffer();
      const r = await mammoth.extractRawText({ arrayBuffer: buf });
      text = r.value;
    }else if(ext === 'pdf'){
      await loadLib(
        'https://fastly.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
        SRI.pdfjs, SRI.pdfjsFallback
      );
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://fastly.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
      const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      const parts = [];
      for(let i=1;i<=pdf.numPages;i++){
        const pg = await pdf.getPage(i);
        const c = await pg.getTextContent();
        parts.push(c.items.map(x => x.str).join(' '));
      }
      text = parts.join('\n');
    }else{
      toast('不支持的文件格式'); docFile = null; return;
    }
    if(!text.trim()){ toast('文档中未提取到文字'); docFile = null; return; }
    docFile.text = text;
    $('docFileInfo').textContent = '已选择：' + file.name + '，提取到 ' + text.length + ' 字，可开始翻译';
    $('docTranslateBtn').disabled = false;
  }catch(e){
    $('docFileInfo').textContent = '读取失败：' + e.message;
    docFile = null;
  }
}
async function runDocTranslate(){
  if(!docFile || !docFile.text) return;
  const tl = $('docTargetLang').value;
  $('docProgress').style.display = '';
  const bar = $('docProgress').firstElementChild;
  $('docTranslateBtn').disabled = true;
  try{
    docPairs = await translateLong(docFile.text, 'auto', tl, p => bar.style.width = Math.round(p*100) + '%');
    $('docResultCard').style.display = '';
    renderDocResult();
    toast('文档翻译完成');
  }catch(e){ toast('文档翻译失败：' + e.message); }
  finally{ $('docTranslateBtn').disabled = false; }
}
function renderDocResult(){
  const bilingual = $('docBilingual').classList.contains('on');
  $('docResult').innerHTML = bilingual
    ? docPairs.map(p => '<div class="bilingual-pair"><div class="o">' + escapeHTML(p.src) + '</div><div class="t">' + escapeHTML(p.dst) + '</div></div>').join('')
    : docPairs.map(p => '<div class="bilingual-pair"><div class="t">' + escapeHTML(p.dst) + '</div></div>').join('');
}
function buildDocText(md){
  const bilingual = $('docBilingual').classList.contains('on');
  return docPairs.map(p => bilingual
    ? (md ? '> ' + p.src + '\n\n' + p.dst : '原文：' + p.src + '\n译文：' + p.dst) + '\n\n'
    : p.dst + '\n\n').join('');
}
function downloadBlob(content, name, type){
  const blob = new Blob([content], { type: type + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  a.click(); URL.revokeObjectURL(a.href);
}

/* ================= 收藏与历史视图 ================= */
let savedSub = 'star';
function initSavedView(){
  $$('.subtab').forEach(b => b.addEventListener('click', () => {
    savedSub = b.dataset.sub;
    $$('.subtab').forEach(x => x.classList.toggle('active', x === b));
    renderSaved();
  }));
}
function renderSaved(){
  const data = savedSub === 'star' ? stars : history;
  const box = $('savedList');
  if(!data.length){ box.innerHTML = '<div class="empty">' + (savedSub === 'star' ? '还没有收藏，翻译时点击星标即可保存' : '暂无翻译历史') + '</div>'; return; }
  box.innerHTML = data.map(it => {
    const starred = stars.some(x => x.id === it.id);
    return '<div class="list-item"><div class="list-main">' +
      '<div class="list-src">' + escapeHTML(it.src) + '</div>' +
      '<div class="list-dst">' + escapeHTML(it.dst) + '</div>' +
      '<div class="list-meta"><span>' + (LANG_NAME[it.sl] || it.sl || '自动') + ' → ' + (LANG_NAME[it.tl] || it.tl) +
      '</span><span>' + new Date(it.ts).toLocaleString() + '</span></div></div>' +
      '<div class="list-actions">' +
      '<button class="mini-btn" data-act="reuse" data-id="' + it.id + '" title="再次使用">' + ICONS.text + '</button>' +
      '<button class="mini-btn ' + (starred ? 'on' : '') + '" data-act="star" data-id="' + it.id + '" title="' + (starred ? '取消收藏' : '收藏') + '">' + ICONS.star + '</button>' +
      '<button class="mini-btn" data-act="del" data-id="' + it.id + '" title="删除">' + ICONS.trash + '</button>' +
      '</div></div>';
  }).join('');
  box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => savedAction(b)));
}
function savedAction(btn){
  const id = btn.dataset.id, act = btn.dataset.act;
  const srcArr = savedSub === 'star' ? stars : history;
  const item = srcArr.find(x => x.id === id);
  if(!item) return;
  if(act === 'reuse'){
    go('text');
    $('textSourceLang').value = item.sl === 'auto' || !LANG_NAME[item.sl] ? 'auto' : item.sl;
    $('textTargetLang').value = item.tl;
    $('textInput').value = item.src;
    $('charCount').textContent = item.src.length + ' 字';
    $('textOutput').textContent = item.dst;
    lastResult = { src:item.src, dst:item.dst, sl:item.sl, tl:item.tl, detected:item.sl, engine:'历史' };
  }else if(act === 'del'){
    if(savedSub === 'star'){ stars = stars.filter(x => x.id !== id); LS.set('fy_stars_v1', stars); }
    else { history = history.filter(x => x.id !== id); LS.set('fy_history_v1', history); }
    renderSaved();
  }else if(act === 'star'){
    if(stars.some(x => x.id === id)){
      stars = stars.filter(x => x.id !== id);
    }else{
      stars.unshift({ ...item, id: item.id || uid() });
    }
    LS.set('fy_stars_v1', stars);
    renderSaved();
  }
}

/* ================= 设置弹窗 ================= */
function initSettings(){
  $('settingBtn').addEventListener('click', openSettings);
  $('settingCancel').addEventListener('click', () => $('settingMask').classList.remove('show'));
  $('settingMask').addEventListener('click', e => { if(e.target === $('settingMask')) $('settingMask').classList.remove('show'); });
  $('settingSave').addEventListener('click', saveSettingsForm);
  $('clearAllData').addEventListener('click', () => {
    localStorage.removeItem('fy_settings_v1');
    localStorage.removeItem('fy_history_v1');
    localStorage.removeItem('fy_stars_v1');
    localStorage.removeItem('fy_mydict_v1');
    localStorage.removeItem('fy_cache_v1');
    toast('本地数据已清空，页面即将刷新');
    setTimeout(() => location.reload(), 800);
  });
}
function openSettings(){
  fillSelect($('setDefaultLang'), LANGS, false);
  $('setDefaultLang').value = settings.target;
  $('setEngine').value = settings.engine;
  $('setTheme').value = settings.theme;
  $('setAiBase').value = settings.aiBase;
  $('setAiKey').value = settings.aiKey;
  $('setAiModel').value = settings.aiModel;
  $('settingMask').classList.add('show');
}
function saveSettingsForm(){
  const aiBase = $('setAiBase').value.trim();
  if(aiBase && !/^https:\/\//i.test(aiBase) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(aiBase)){
    toast('AI 接口地址必须以 https:// 开头（本机调试可用 http://localhost:端口）');
    return;
  }
  settings.target = $('setDefaultLang').value;
  settings.engine = $('setEngine').value;
  settings.theme = $('setTheme').value;
  settings.aiBase = aiBase;
  settings.aiKey = $('setAiKey').value.trim();
  settings.aiModel = $('setAiModel').value.trim();
  saveSettings();
  applyTheme();
  $('textTargetLang').value = settings.target;
  $('camTargetLang').value = settings.target;
  $('docTargetLang').value = settings.target;
  $('settingMask').classList.remove('show');
  toast('设置已保存');
}

/* ================= AI 润色弹窗 ================= */
function initPolish(){
  $('polishCancel').addEventListener('click', () => $('polishMask').classList.remove('show'));
  $('polishMask').addEventListener('click', e => { if(e.target === $('polishMask')) $('polishMask').classList.remove('show'); });
  $('polishRun').addEventListener('click', runPolish);
}
function openPolish(){
  if(!lastResult){ toast('请先完成一次翻译'); return; }
  if(!settings.aiBase || !settings.aiKey || !settings.aiModel){
    toast('请先在设置中配置自定义 AI 接口');
    openSettings();
    return;
  }
  $('polishSource').textContent = lastResult.dst;
  $('polishResult').textContent = '';
  $('polishResultWrap').style.display = 'none';
  $('polishMask').classList.add('show');
}
async function runPolish(){
  const styles = {
    formal:'正式商务语气，措辞专业得体',
    casual:'自然口语风格，亲切流畅',
    concise:'简洁精炼，去除冗余表达',
    academic:'学术严谨，术语准确，逻辑清晰'
  };
  const text = $('polishSource').textContent;
  $('polishRun').disabled = true;
  try{
    const r = await fetchWithTimeout(settings.aiBase.replace(/\/+$/,'') + '/chat/completions', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer ' + settings.aiKey },
      body: JSON.stringify({
        model: settings.aiModel, temperature: 0.4,
        messages: [
          { role:'system', content:'You are an expert editor. Polish the user text using ' + styles[$('polishStyle').value] +
            '. Keep its original language and meaning. Output ONLY the polished text.' },
          { role:'user', content:text }
        ]
      })
    });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    $('polishResult').textContent = d.choices[0].message.content.trim();
    $('polishResultWrap').style.display = '';
  }catch(e){ toast('润色失败：' + e.message); }
  $('polishRun').disabled = false;
}

/* ================= 划词释义弹窗 ================= */
let lastRect = null;
const EXT_ICON = svg('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>','width="16" height="16"');
const DICT_SOURCES = [
  ['维基词典 Wiktionary','自由多语种百科词典', w => 'https://en.wiktionary.org/wiki/' + w.replace(/ /g,'_')],
  ['Merriam-Webster 韦氏词典','美式权威，释义严谨', w => 'https://www.merriam-webster.com/dictionary/' + w.replace(/ /g,'-')],
  ['Cambridge 剑桥词典','发音与例句丰富', w => 'https://dictionary.cambridge.org/dictionary/english/' + w.replace(/ /g,'-')],
  ['Longman 朗文词典','经典例句与用法辨析', w => 'https://www.ldoceonline.com/dictionary/' + w.replace(/ /g,'-')],
  ['Oxford 牛津学习者词典','学术权威，术语精准', w => 'https://www.oxfordlearnersdictionaries.com/definition/english/' + w.replace(/ /g,'-')]
];
async function fetchWordData(word){
  const r = await fetchWithTimeout('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word.toLowerCase()));
  if(!r.ok) throw new Error('not found');
  const d = await r.json();
  return d[0];
}
/* 词性缩写（词典惯例）+ 释义本地化（dictionaryapi.dev 只返回英文释义） */
const POS_ABBR = { verb:'v.', noun:'n.', adjective:'adj.', adverb:'adv.', pronoun:'pron.',
  preposition:'prep.', conjunction:'conj.', interjection:'int.', exclamation:'int.',
  determiner:'det.', numeral:'num.', article:'art.', auxiliary:'aux.' };
async function localizeDefs(items, tl){
  const wantZh = !!(tl && String(tl).indexOf('zh') === 0);
  const labelOf = it => (wantZh ? (POS_ABBR[it.pos] || it.pos) : it.pos);
  if(!wantZh) return items.map(it => it.pos + '：' + it.def);
  if(aiReady()){
    try{
      const zh = await aiTranslateList(items.map(it => it.def), tl);
      return items.map((it, i) => labelOf(it) + ' ' + zh[i]);
    }catch(e){ /* 回退到机器翻译 */ }
  }
  const out = [];
  for(let i = 0; i < items.length; i += 3){
    const batch = items.slice(i, i + 3);
    const done = await Promise.all(batch.map(async it => {
      try{
        const r = await translate(it.def, 'en', tl);
        return labelOf(it) + ' ' + r.text.trim();
      }catch(e){
        return labelOf(it) + ' ' + it.def;
      }
    }));
    out.push.apply(out, done);
  }
  return out;
}
function sourceLinksHtml(word){
  return DICT_SOURCES.map(([name, desc, fn]) =>
    '<a class="pop-src-link" href="' + fn(encodeURIComponent(word)) + '" target="_blank" rel="noopener noreferrer">' +
    EXT_ICON + '<span class="src-name">' + name + '</span><span class="src-desc">' + desc + '</span></a>').join('');
}
function phraseSourceHtml(text){
  const q = encodeURIComponent(text);
  const rows = [
    ['DeepL 翻译器','高质量整句翻译', 'https://www.deepl.com/translator#en/zh/' + q],
    ['Google 翻译','多语种整句翻译', 'https://translate.google.com/?sl=auto&tl=' + settings.target + '&text=' + q + '&op=translate'],
    ['Wiktionary 检索','查词与短语搜索', 'https://en.wiktionary.org/w/index.php?search=' + q]
  ];
  return rows.map(([name, desc, url]) =>
    '<a class="pop-src-link" href="' + url + '" target="_blank" rel="noopener noreferrer">' +
    EXT_ICON + '<span class="src-name">' + name + '</span><span class="src-desc">' + desc + '</span></a>').join('');
}
function placePop(rect){
  const pop = $('selPop');
  const w = pop.offsetWidth || 380, h = pop.offsetHeight || 200;
  let left = rect.left + rect.width / 2 - w / 2;
  left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
  let top = rect.bottom + 8;
  if(top + h > window.innerHeight - 8) top = rect.top - h - 8;
  if(top < 8) top = 8;
  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
}
function initSelectionPop(){
  const pop = $('selPop');
  document.addEventListener('mouseup', onSelect);
  document.addEventListener('keyup', e => { if(e.key === 'Shift') onSelect(); });
  document.addEventListener('mousedown', e => {
    if(!pop.contains(e.target)) pop.classList.remove('show');
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') pop.classList.remove('show'); });
  window.addEventListener('scroll', () => pop.classList.remove('show'), true);
}
async function onSelect(){
  const pop = $('selPop');
  let text = '', rect = null;
  const ae = document.activeElement;
  if(ae && (ae.tagName === 'TEXTAREA' || ae.tagName === 'INPUT') && ae.selectionStart !== ae.selectionEnd){
    text = ae.value.slice(ae.selectionStart, ae.selectionEnd);
    rect = ae.getBoundingClientRect();
  }else{
    const sel = window.getSelection();
    if(!sel.rangeCount || sel.isCollapsed){ pop.classList.remove('show'); return; }
    if(sel.anchorNode && pop.contains(sel.anchorNode)) return;
    text = sel.toString();
    rect = sel.getRangeAt(0).getBoundingClientRect();
  }
  text = text.replace(/\s+/g, ' ').trim();
  if(!text || text.length > 120 || !rect){ pop.classList.remove('show'); return; }
  lastRect = rect;
  pop.classList.add('show');
  pop.innerHTML = '<div class="pop-loading">正在查询“' + escapeHTML(text) + '”……</div>';
  placePop(rect);
  const isWord = /^[a-zA-Z][a-zA-Z'-]{0,30}$/.test(text);
  try{
    if(isWord) await renderWordPop(text);
    else await renderPhrasePop(text);
  }catch(e){
    pop.innerHTML = '<div class="pop-loading">本地词库未收录，可点击来源在线检索</div>' +
      '<div class="pop-sources">' + (isWord ? sourceLinksHtml(text) : phraseSourceHtml(text)) + '</div>';
    placePop(rect);
  }
}
async function renderWordPop(word){
  const d = await fetchWordData(word);
  const phonetic = d.phonetic || (d.phonetics && d.phonetics.map(p => p.text).find(Boolean)) || '';
  const examples = [];
  for(const m of d.meanings){
    for(const df of m.definitions){
      if(df.example && !examples.includes(df.example)) examples.push(df.example);
    }
  }
  $('selPop').innerHTML =
    '<div class="pop-word">' + escapeHTML(d.word) +
      (phonetic ? '<span class="ph">' + escapeHTML(phonetic) + '</span>' : '') +
      '<button class="mini-btn" id="popSpeak" title="朗读单词">' + ICONS.speaker + '</button>' +
      '<button class="mini-btn" id="popAddDict" title="录入我的词典">' + ICONS.star + '</button></div>' +
    '<div class="pop-section"><div class="sec-title">' +
      ICONS.bookmark.replace('width="20" height="20"','width="14" height="14"') + '释义</div>' +
      d.meanings.slice(0,3).map(m =>
        '<div class="pop-meaning"><span class="pos">' + escapeHTML(m.partOfSpeech) + '</span><ol>' +
        m.definitions.slice(0,2).map(df => '<li>' + escapeHTML(df.definition) + '</li>').join('') +
        '</ol></div>').join('') + '</div>' +
    (examples.length ? '<div class="sec-title" style="margin-top:10px">经典例句</div><ul class="pop-example">' +
      examples.slice(0,5).map(ex => '<li>' + escapeHTML(ex) + '</li>').join('') + '</ul>' : '') +
    '<div class="pop-section"><div class="sec-title">' +
      ICONS.doc.replace('width="20" height="20"','width="14" height="14"') + '来源（点击进入）</div>' +
      '<div class="pop-sources">' + sourceLinksHtml(d.word) + '</div></div>';
  $('popSpeak').addEventListener('click', () => speak(d.word, 'en'));
  $('popAddDict').addEventListener('click', async (ev) => {
    const btn = ev.currentTarget;
    if(btn.disabled) return;
    if(myDict.some(x => x.word.toLowerCase() === d.word.toLowerCase())){ toast('该单词已在我的词典中'); return; }
    btn.disabled = true;
    toast('正在翻译释义…');
    try{
      myDict.unshift(await entryFromWordData(d));
      LS.set('fy_mydict_v1', myDict);
      renderMyDict();
      startReview();
      toast('已录入我的词典');
    }catch(e){
      toast('录入失败：' + e.message);
    }finally{
      btn.disabled = false;
    }
  });
  placePop(lastRect);
}
async function renderPhrasePop(text){
  const detected = detectLanguage(text);
  const tl = (detected === 'zh-CN' || detected === 'zh-TW') ? 'en' : settings.target;
  const r = await translate(text, detected, tl);
  $('selPop').innerHTML =
    '<div class="pop-word" style="font-size:15px">' + escapeHTML(text) + '</div>' +
    '<div class="pop-section"><div class="sec-title">译文 · ' + (LANG_NAME[tl] || tl) + '</div><div>' +
      escapeHTML(r.text) + '</div></div>' +
    '<div class="pop-section"><div class="sec-title">来源（点击进入）</div><div class="pop-sources">' +
      phraseSourceHtml(text) + '</div></div>';
  placePop(lastRect);
}

/* ================= 我的词典（录入/编辑/导入导出） ================= */
let myDict = LS.get('fy_mydict_v1', []);
let editingId = null;
function initMyDict(){
  $('myDictTitle').innerHTML = ICONS.bookmark + '录入我的词典';
  $('mdListTitle').innerHTML = ICONS.doc + '词典词条（' + myDict.length + '）';
  $('mdSave').addEventListener('click', saveMyDictEntry);
  $('mdReset').addEventListener('click', resetMdForm);
  $('mdFetch').addEventListener('click', autoFillMd);
  $('mdSearch').addEventListener('input', renderMyDict);
  $('mdList').addEventListener('click', myDictAction);
  $('mdExport').addEventListener('click', exportMyDict);
  $('mdImportBtn').addEventListener('click', () => $('mdImport').click());
  $('mdImport').addEventListener('change', importMyDict);
  renderMyDict();
}
function resetMdForm(){
  ['mdWord','mdPhonetic','mdDefs','mdExamples','mdNote'].forEach(id => $(id).value = '');
  editingId = null;
  $('mdSave').textContent = '录入词典';
}
async function autoFillMd(){
  const word = $('mdWord').value.trim();
  if(!word || !/^[a-zA-Z][a-zA-Z'-]{0,30}$/.test(word)){ toast('请先输入正确的英文单词'); return; }
  try{
    const d = await fetchWordData(word);
    if(!$('mdPhonetic').value)
      $('mdPhonetic').value = d.phonetic || (d.phonetics && d.phonetics.map(p => p.text).find(Boolean)) || '';
    const items = [], exs = [];
    for(const m of d.meanings){
      for(const df of m.definitions){
        items.push({ pos:m.partOfSpeech, def:df.definition });
        if(df.example) exs.push(df.example);
      }
    }
    toast('正在翻译释义…');
    const defs = await localizeDefs(items.slice(0,8), settings.target);
    $('mdDefs').value = defs.join('\n');
    $('mdExamples').value = [...new Set(exs)].slice(0,6).join('\n');
    toast('释义已补全（' + (String(settings.target).indexOf('zh') === 0 ? '中文' : LANG_NAME[settings.target] || settings.target) + '），可继续编辑');
  }catch(e){ toast('未找到该词，可手动填写'); }
}
function saveMyDictEntry(){
  const word = $('mdWord').value.trim();
  if(!word){ toast('请填写单词'); return; }
  const entry = {
    id: editingId || uid(),
    word,
    phonetic: $('mdPhonetic').value.trim(),
    defs: $('mdDefs').value.split('\n').map(s => s.trim()).filter(Boolean),
    examples: $('mdExamples').value.split('\n').map(s => s.trim()).filter(Boolean),
    note: $('mdNote').value.trim(),
    learned: false, misses: 0,
    updated: Date.now()
  };
  const dup = myDict.find(x => x.word.toLowerCase() === word.toLowerCase() && x.id !== entry.id);
  if(dup){ toast('该单词已存在，请直接编辑原词条'); return; }
  if(editingId){
    const i = myDict.findIndex(x => x.id === editingId);
    entry.ts = myDict[i].ts;
    entry.learned = !!myDict[i].learned;
    entry.misses = myDict[i].misses || 0;
    myDict[i] = entry;
    toast('词条已更新');
  }else{
    entry.ts = Date.now();
    myDict.unshift(entry);
    toast('已录入词典');
  }
  LS.set('fy_mydict_v1', myDict);
  resetMdForm();
  renderMyDict();
  startReview();
}
function renderMyDict(){
  const q = $('mdSearch').value.trim().toLowerCase();
  const data = myDict.filter(e => !q
    || e.word.toLowerCase().includes(q)
    || e.defs.join(' ').toLowerCase().includes(q)
    || e.note.toLowerCase().includes(q));
  $('mdListTitle').innerHTML = ICONS.doc + '词典词条（' + myDict.length + '）';
  if(!data.length){
    $('mdList').innerHTML = '<div class="empty">' + (myDict.length ? '没有匹配的词条' : '暂无词条，在上方录入第一个单词') + '</div>';
    return;
  }
  $('mdList').innerHTML = data.map(entryHtml).join('');
}
function entryHtml(e){
  return '<div class="list-item"><div class="list-main">' +
    '<div class="list-src">' + escapeHTML(e.word) +
      (e.learned ? '<span class="badge">已掌握</span>' : '') +
      (e.phonetic ? ' <span style="font-size:12.5px;color:var(--muted);font-weight:400">' + escapeHTML(e.phonetic) + '</span>' : '') + '</div>' +
    (e.defs.length ? '<div class="list-dst">' + e.defs.slice(0,3).map(escapeHTML).join('<br>') + '</div>' : '') +
    (e.examples.length ? '<div class="list-meta">例句：' + escapeHTML(e.examples[0]) + '</div>' : '') +
    (e.note ? '<div class="list-meta">笔记：' + escapeHTML(e.note) + '</div>' : '') +
    '<div class="list-meta"><a href="https://en.wiktionary.org/wiki/' + encodeURIComponent(e.word) +
      '" target="_blank" rel="noopener">在线查看来源</a><span>' + new Date(e.updated).toLocaleDateString() + '</span></div>' +
    '</div><div class="list-actions">' +
    '<button class="mini-btn" data-mdact="edit" data-id="' + e.id + '" title="编辑">' + ICONS.text + '</button>' +
    '<button class="mini-btn" data-mdact="del" data-id="' + e.id + '" title="删除">' + ICONS.trash + '</button>' +
    '</div></div>';
}
function myDictAction(ev){
  const b = ev.target.closest('button[data-mdact]');
  if(!b) return;
  const e = myDict.find(x => x.id === b.dataset.id);
  if(!e) return;
  if(b.dataset.mdact === 'del'){
    myDict = myDict.filter(x => x.id !== e.id);
    LS.set('fy_mydict_v1', myDict);
    renderMyDict();
    startReview();
  }else{
    editingId = e.id;
    $('mdWord').value = e.word;
    $('mdPhonetic').value = e.phonetic || '';
    $('mdDefs').value = e.defs.join('\n');
    $('mdExamples').value = e.examples.join('\n');
    $('mdNote').value = e.note || '';
    $('mdSave').textContent = '保存修改';
    window.scrollTo({ top: 0, behavior:'smooth' });
  }
}
function exportMyDict(){
  if(!myDict.length){ toast('暂无词条可导出'); return; }
  downloadBlob(JSON.stringify(myDict, null, 2), '我的词典.json', 'application/json');
}
function importMyDict(ev){
  const f = ev.target.files[0];
  if(!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try{
      const arr = JSON.parse(fr.result);
      if(!Array.isArray(arr)) throw new Error('格式不符');
      const known = new Set(myDict.map(x => x.word.toLowerCase()));
      let added = 0;
      for(const x of arr){
        if(!x.word || known.has(String(x.word).toLowerCase())) continue;
        myDict.unshift({
          id: uid(), word: String(x.word),
          phonetic: x.phonetic || '', defs: Array.isArray(x.defs) ? x.defs : [],
          examples: Array.isArray(x.examples) ? x.examples : [], note: x.note || '',
          learned: !!x.learned, misses: x.misses || 0,
          ts: Date.now(), updated: Date.now()
        });
        known.add(String(x.word).toLowerCase());
        added++;
      }
      LS.set('fy_mydict_v1', myDict);
      renderMyDict();
      startReview();
      toast('导入完成，新增 ' + added + ' 条');
    }catch(e){ toast('导入失败：JSON 格式不正确'); }
    ev.target.value = '';
  };
  fr.readAsText(f, 'utf-8');
}
/* 划词弹窗一键录入 */
async function entryFromWordData(d){
  const items = [], exs = [];
  for(const m of d.meanings){
    for(const df of m.definitions){
      items.push({ pos:m.partOfSpeech, def:df.definition });
      if(df.example) exs.push(df.example);
    }
  }
  const defs = await localizeDefs(items.slice(0,8), settings.target);
  return {
    id: uid(), word: d.word,
    phonetic: d.phonetic || (d.phonetics && d.phonetics.map(p => p.text).find(Boolean)) || '',
    defs: defs, examples: [...new Set(exs)].slice(0,6),
    note: '', learned: false, misses: 0, ts: Date.now(), updated: Date.now()
  };
}

/* ================= 闪卡复习 ================= */
let reviewPool = [], reviewIdx = 0;
function initReview(){
  $('reviewTitle').innerHTML = ICONS.bookmark + '闪卡复习';
  $('rcReveal').addEventListener('click', toggleReveal);
  $('rcKnow').addEventListener('click', markKnow);
  $('rcDontKnow').addEventListener('click', markDontKnow);
  $('rcSpeak').addEventListener('click', () => { const e = reviewPool[reviewIdx]; if(e) speak(e.word, 'en'); });
  $('rcReset').addEventListener('click', resetReview);
  startReview();
}
function startReview(){
  reviewPool = myDict.filter(e => !e.learned).slice();
  for(let i = reviewPool.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [reviewPool[i], reviewPool[j]] = [reviewPool[j], reviewPool[i]];
  }
  reviewIdx = 0;
  renderReview();
}
function renderReview(){
  const known = myDict.filter(e => e.learned).length;
  $('reviewProgress').textContent = '已掌握 ' + known + ' / 共 ' + myDict.length + '，本轮待复习 ' + reviewPool.length;
  if(!reviewPool.length){
    $('rcWord').textContent = myDict.length ? '全部掌握了' : '暂无词条';
    $('rcPhonetic').textContent = '';
    $('rcDefs').hidden = true; $('rcExamples').hidden = true;
    $('rcReveal').disabled = true; $('rcKnow').disabled = true; $('rcDontKnow').disabled = true;
    return;
  }
  $('rcReveal').disabled = false; $('rcKnow').disabled = false; $('rcDontKnow').disabled = false;
  const e = reviewPool[reviewIdx];
  $('rcWord').textContent = e.word;
  $('rcPhonetic').textContent = e.phonetic || '';
  $('rcDefs').hidden = true; $('rcExamples').hidden = true;
  $('rcDefs').innerHTML = e.defs.length ? '<ol>' + e.defs.map(d => '<li>' + escapeHTML(d) + '</li>').join('') + '</ol>' : '';
  $('rcExamples').innerHTML = e.examples.map(x => '<div>例：' + escapeHTML(x) + '</div>').join('');
  $('rcReveal').textContent = '显示释义';
}
function toggleReveal(){
  if(!reviewPool[reviewIdx]) return;
  const show = $('rcDefs').hidden;
  $('rcDefs').hidden = !show; $('rcExamples').hidden = !show;
  $('rcReveal').textContent = show ? '隐藏释义' : '显示释义';
}
function advanceReview(){
  reviewIdx++;
  if(reviewIdx >= reviewPool.length){ toast('本轮复习完成'); startReview(); }
  else renderReview();
}
function markKnow(){
  const e = reviewPool[reviewIdx]; if(!e) return;
  e.learned = true;
  LS.set('fy_mydict_v1', myDict);
  renderMyDict();
  advanceReview();
}
function markDontKnow(){
  const e = reviewPool[reviewIdx]; if(!e) return;
  e.misses = (e.misses || 0) + 1;
  LS.set('fy_mydict_v1', myDict);
  renderMyDict();
  advanceReview();
}
function resetReview(){
  myDict.forEach(e => { e.learned = false; });
  LS.set('fy_mydict_v1', myDict);
  renderMyDict();
  startReview();
  toast('掌握状态已重置');
}

/* ================= 主题按钮与初始化 ================= */
function initThemeBtn(){
  $('themeBtn').addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    settings.theme = dark ? 'light' : 'dark';
    saveSettings(); applyTheme();
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if(settings.theme === 'system') applyTheme();
  });
}
function init(){
  injectStatic();
  applyTheme();
  initTextView();
  initTalkView();
  initCameraView();
  initDocView();
  initSavedView();
  initSettings();
  initPolish();
  initSelectionPop();
  initMyDict();
  initReview();
  initThemeBtn();
  initOffline();
  bindRouter();
  if('speechSynthesis' in window) speechSynthesis.getVoices();
  $('textTargetLang').addEventListener('change', () => {
    settings.target = $('textTargetLang').value; saveSettings();
  });
}
document.addEventListener('DOMContentLoaded', init);
