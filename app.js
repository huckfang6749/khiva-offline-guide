const $ = (id) => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };

// ---------- 測試紀錄（只存在這支手機） ----------
const LOG_KEY = 'khiva-guide-log';
const readLog = () => { try { return JSON.parse(localStorage.getItem(LOG_KEY)) || []; } catch { return []; } };
function log(text) {
  const lines = [...readLog(), `${new Date().toLocaleTimeString('zh-TW', { hour12: false })} ${text}`].slice(-60);
  try { localStorage.setItem(LOG_KEY, JSON.stringify(lines)); } catch { /* 存不下就只顯示在畫面 */ }
  $('log').textContent = lines.join('\n');
}
$('copy').onclick = async () => {
  const text = `${navigator.userAgent}\n${$('log').textContent}`;
  try { await navigator.clipboard.writeText(text); $('copy').textContent = '已複製'; }
  catch { $('copy').textContent = '無法複製，請改用截圖'; }
  setTimeout(() => { $('copy').textContent = '複製測試紀錄'; }, 2500);
};
$('clear').onclick = () => { localStorage.removeItem(LOG_KEY); $('log').textContent = ''; };

// ---------- 連線與離線檔案 ----------
const showNet = () => { $('net').textContent = navigator.onLine ? '已連線' : '離線中'; };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();
const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
log(`開啟：${standalone ? '桌面圖示' : '瀏覽器分頁'}，${navigator.onLine ? '已連線' : '離線'}`);
(async () => {
  try {
    await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    $('ready').textContent = '✓ 文字導覽可以離線使用';
  } catch {
    $('ready').textContent = '離線檔案沒有準備好。請連上網路，關掉再重開一次。';
    log('離線檔案準備失敗');
  }
})();

// ---------- 定位 ----------
function distance(a, b) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
}
const showDistance = (m) => m < 1000 ? `${Math.round(m / 5) * 5} 公尺` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} 公里`;

function placeButton(p, meters) {
  const b = el('button', '', 'place'), left = el('span', p.name);
  left.append(el('small', p.guide ? '有導覽' : '導覽尚未製作'));
  b.append(left);
  if (meters !== undefined) b.append(el('span', showDistance(meters), 'dist'));
  b.onclick = () => { location.hash = p.id; };
  return b;
}
function showNearby(pos, simulated) {
  const ranked = PLACES.map((p) => [p, distance(pos, p)]).sort((a, b) => a[1] - b[1]);
  $('nearby').replaceChildren(...ranked.slice(0, 4).map(([p, m]) => placeButton(p, m)));
  if (simulated) return '目前是模擬位置：卡爾塔米諾宣禮塔旁。';
  const far = ranked[0][1] > 3000 ? '你目前不在希瓦附近，距離僅供測試。' : '巷弄裡定位會偏，請選你眼前的景點。';
  return `定位成功，誤差約 ${Math.round(pos.accuracy)} 公尺。${far}`;
}

const GPS_ERRORS = {
  1: '手機沒有允許定位。請到「設定 → 隱私權與安全性 → 定位服務」，允許你使用的瀏覽器或「希瓦導覽」，再試一次。',
  2: '現在抓不到位置。請到戶外空曠處再試，或從下方自己選景點。',
  3: '等了太久還沒定位到。請到戶外空曠處再試，或從下方自己選景點。'
};
let watch = null, tick = null;
function stopLocate() {
  navigator.geolocation?.clearWatch(watch); clearInterval(tick); watch = null;
  $('locate').textContent = '重新定位';
}
$('locate').onclick = () => {
  if (watch !== null) { stopLocate(); $('gps').textContent = '已停止定位。'; return; }
  if (!navigator.geolocation) { $('gps').textContent = '這個瀏覽器不支援定位，請從下方自己選景點。'; return; }
  const start = Date.now(), seconds = () => Math.round((Date.now() - start) / 1000);
  const how = navigator.onLine ? '已連線' : '離線';
  let best = null;
  $('nearby').replaceChildren();
  $('locate').textContent = '停止定位';
  const finish = () => {
    stopLocate();
    if (best) log(`定位成功（${how}）：${seconds()} 秒，誤差約 ${Math.round(best.accuracy)} 公尺`);
  };
  const waiting = () => {
    if (!best) $('gps').textContent = `定位中…已等 ${seconds()} 秒。離線時第一次可能要一兩分鐘，請待在戶外。`;
    // 有位置後再等一下，讓誤差縮小；太久都沒有就放棄
    if (best && seconds() >= 20) finish();
    if (!best && seconds() >= 120) { stopLocate(); $('gps').textContent = GPS_ERRORS[3]; log(`定位逾時（${how}）`); }
  };
  tick = setInterval(waiting, 1000); waiting();
  watch = navigator.geolocation.watchPosition((g) => {
    const pos = { lat: g.coords.latitude, lon: g.coords.longitude, accuracy: g.coords.accuracy };
    if (best && pos.accuracy > best.accuracy) return;
    best = pos;
    $('gps').textContent = showNearby(pos);
    if (pos.accuracy <= 15) finish();
  }, (err) => {
    // 暫時抓不到時繼續等，只有被拒絕才立刻停止
    if (err.code !== 1) return;
    stopLocate(); $('gps').textContent = GPS_ERRORS[1]; log(`定位被拒絕（${how}）`);
  }, { enableHighAccuracy: true, maximumAge: 0, timeout: 120000 });
};
$('simulate').onclick = () => {
  if (watch !== null) stopLocate();
  $('gps').textContent = showNearby({ lat: 41.37845, lon: 60.35785 }, true);
};

// ---------- 語音檔（存 IndexedDB，不受其他 App 清快取影響） ----------
function store(mode, run) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('khiva-guide', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('audio');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result, tx = db.transaction('audio', mode), req = run(tx.objectStore('audio'));
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}
const player = $('player');
let current = null, objectUrl = null;
let audioData = null, track = null; // track：正在播第幾段，-1 是全部
const BYTES_PER_SECOND = 8000; // 語音固定 64 kbps
const audioKey = (p) => `${p.id}-v${p.guide.audio.version}`;
const megabytes = (n) => `${(n / 1e6).toFixed(1)} MB`;

function unloadAudio() {
  player.pause(); player.removeAttribute('src'); player.load();
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = audioData = track = null;
  showPlaying();
}
function loadAudio(p, buffer) {
  unloadAudio();
  audioData = buffer;
  setTrack(-1);
  $('audiostate').textContent = '✓ 語音已存在手機，可以離線播放';
  player.hidden = $('remove').hidden = $('playall').hidden = false; $('download').hidden = true;
  showPlaying();
}

// 一個景點一個語音檔，各段依序接在一起；只播一段時切出那一段
const partStart = (g, i) => g.parts.slice(0, i).reduce((sum, x) => sum + x.bytes, 0);
function setTrack(i) {
  const g = current.guide, start = i < 0 ? 0 : partStart(g, i), end = i < 0 ? g.audio.bytes : start + g.parts[i].bytes;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(new Blob([audioData.slice(start, end)], { type: 'audio/mpeg' }));
  track = i; player.src = objectUrl;
}
function toggleTrack(i) {
  if (track === i && !player.paused) { player.pause(); return; }
  if (track !== i) setTrack(i);
  player.play().catch((err) => {
    if (err.name !== 'AbortError') $('audiostate').textContent = '沒有開始播放，請再按一次。';
  });
}
// 連續播放時，由播放時間推算目前是哪一段
function playingPart() {
  if (track === null || track >= 0) return track;
  const g = current.guide, at = player.currentTime * BYTES_PER_SECOND;
  let i = g.parts.length - 1;
  while (i > 0 && partStart(g, i) > at) i--;
  return i;
}
function showPlaying() {
  const on = track !== null && !player.paused, now = on ? playingPart() : null;
  $('playall').textContent = on && track === -1 ? '⏸ 暫停' : '▶ 全部連續播放';
  $('playing').textContent = on ? `播放中：${current.guide.parts[now].title}` : '';
  document.querySelectorAll('.part').forEach((card, i) => {
    const b = card.querySelector('.play');
    b.hidden = !audioData;
    b.textContent = on && track === i ? '⏸ 暫停' : `▶ 播放這段（${b.dataset.time}）`;
    card.classList.toggle('now', on && now === i);
  });
}
$('playall').onclick = () => toggleTrack(-1);
for (const name of ['play', 'pause', 'ended', 'timeupdate']) player.addEventListener(name, showPlaying);
async function showAudio(p) {
  unloadAudio();
  player.hidden = $('remove').hidden = $('download').hidden = $('playall').hidden = true;
  $('audiobox').hidden = !p.guide;
  if (!p.guide) return;
  $('audiostate').textContent = '正在檢查語音檔…';
  let saved;
  try { saved = await store('readonly', (s) => s.get(audioKey(p))); } catch { /* 當作沒下載 */ }
  if (current !== p) return;
  if (saved) return loadAudio(p, saved);
  $('audiostate').textContent = '還沒下載。請在有網路時先下載，之後就能離線聽，也可以一段一段選來播放。';
  $('download').textContent = `下載語音（${megabytes(p.guide.audio.bytes)}）`;
  $('download').hidden = false;
}
async function downloadAudio(p, signal) {
  const a = p.guide.audio;
  const res = await fetch(`${a.url}?v=${a.version}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = await res.arrayBuffer();
  if (buffer.byteLength !== a.bytes) throw new Error('檔案不完整');
  await store('readwrite', (s) => {
    for (let v = 1; v < a.version; v++) s.delete(`${p.id}-v${v}`); // 換新版時刪掉舊語音
    return s.put(buffer, audioKey(p));
  });
  navigator.storage?.persist?.().catch(() => {});
  log(`語音下載完成：${p.name}`);
  if (current === p && !audioData) loadAudio(p, buffer);
}
$('download').onclick = async () => {
  const p = current;
  if (!navigator.onLine) { $('audiostate').textContent = '現在沒有網路，無法下載。連上網路後再按一次。'; return; }
  $('download').disabled = true; $('audiostate').textContent = '下載中，請不要關掉畫面…';
  try {
    await downloadAudio(p);
    showAll();
  } catch (err) {
    log(`語音下載失敗：${err.message || err.name}`);
    if (current === p) $('audiostate').textContent = err.name === 'QuotaExceededError' ? '手機空間不足，無法存語音檔。' : '下載沒有完成，請檢查網路後再按一次。';
  } finally { $('download').disabled = false; }
};

// ---------- 全部下載 ----------
let batch = null; // 正在全部下載時，用來停止
async function missingAudio() {
  const keys = new Set(await store('readonly', (s) => s.getAllKeys()));
  return PLACES.filter((p) => p.guide && !keys.has(audioKey(p)));
}
const totalBytes = (places) => places.reduce((sum, p) => sum + p.guide.audio.bytes, 0);
// message 是剛下載完的結果（停止、失敗），顯示在按鈕上方
async function showAll(message) {
  if (batch) return;
  let todo;
  try { todo = await missingAudio(); } catch {
    $('allstate').textContent = '讀不到手機裡的語音檔。請關掉再重開一次。';
    return;
  }
  if (batch) return;
  const total = PLACES.filter((p) => p.guide).length;
  $('downloadall').hidden = !todo.length;
  $('downloadall').textContent = `下載全部語音（${todo.length} 個景點，${megabytes(totalBytes(todo))}）`;
  $('allstate').textContent = message || (todo.length
    ? `已下載 ${total - todo.length} / ${total} 個景點。請在有網路時下載。`
    : `✓ ${total} 個景點的語音都在手機裡，可以離線播放。`);
}
$('downloadall').onclick = async () => {
  if (batch) { batch.abort(); return; }
  if (!navigator.onLine) { $('allstate').textContent = '現在沒有網路，無法下載。連上網路後再按一次。'; return; }
  const running = batch = new AbortController();
  $('downloadall').textContent = '停止下載';
  let failed = 0, full = false;
  try {
    const todo = await missingAudio();
    for (const [i, p] of todo.entries()) {
      if (running.signal.aborted) break;
      $('allstate').textContent = `下載中 ${i + 1} / ${todo.length}：${p.name}。請不要關掉畫面…`;
      try { await downloadAudio(p, running.signal); } catch (err) {
        if (running.signal.aborted) break;
        log(`語音下載失敗：${p.name}，${err.message || err.name}`);
        if (err.name === 'QuotaExceededError') { full = true; break; }
        failed += 1;
      }
    }
  } catch { failed += 1; }
  batch = null;
  showAll(full ? '手機空間不足，沒有下載完。清出空間後再按一次。'
    : running.signal.aborted ? '已停止下載。下載好的景點會保留。'
      : failed ? `有 ${failed} 個沒有下載成功。請檢查網路後再按一次。` : '');
};
$('remove').onclick = async () => {
  const p = current;
  try { await store('readwrite', (s) => s.delete(audioKey(p))); } catch { $('audiostate').textContent = '刪除失敗，請再試一次。'; return; }
  if (current === p) showAudio(p);
  showAll();
};

// 靜音鍵打開時也要有聲音
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* 舊版系統沒有 */ }
player.onplay = () => {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: track >= 0 ? current.guide.parts[track].title : current.name, artist: '希瓦離線導覽', album: current.name
  });
  navigator.mediaSession.setActionHandler('play', () => player.play());
  navigator.mediaSession.setActionHandler('pause', () => player.pause());
};
player.onerror = () => { if (player.getAttribute('src')) { $('audiostate').textContent = '語音無法播放。請刪除語音檔後重新下載。'; log('語音播放錯誤'); } };

// 鎖屏測試：比較離開畫面多久、聲音前進多久
let left = null, ended = false;
player.onended = () => { ended = true; };
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    ended = false;
    left = player.paused ? null : { at: Date.now(), audio: player.currentTime };
  } else if (left) {
    const away = Math.round((Date.now() - left.at) / 1000), moved = Math.round(player.currentTime - left.audio);
    left = null;
    if (away < 5) return;
    const ok = ended || moved >= away * 0.8;
    const text = `鎖屏或離開 ${away} 秒，聲音前進 ${moved} 秒：${ok ? '有繼續播放' : '中途停了'}`;
    log(text); $('audiostate').textContent = text;
  }
});

// ---------- 景點頁 ----------
function card(title, ...children) { const c = el('div', '', 'card'); c.append(el('h2', title), ...children); return c; }
function list(items) { const u = el('ul'); u.append(...items); return u; }
function partCard(part) {
  const play = el('button', '', 'play primary wide'), more = el('details');
  const seconds = Math.round(part.bytes / BYTES_PER_SECOND);
  play.dataset.time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  play.hidden = true;
  play.onclick = () => toggleTrack(current.guide.parts.indexOf(part));
  more.append(el('summary', '看文字'), ...part.text.map((t) => el('p', t)));
  const c = card(part.title, el('p', part.where, 'note'), play, more);
  c.classList.add('part');
  return c;
}
function guideCards(g) {
  const facts = el('dl');
  g.facts.forEach(([k, v]) => facts.append(el('dt', k), el('dd', v)));
  const links = g.sources.map(([k, url]) => { const li = el('li'), a = el('a', k); a.href = url; a.target = '_blank'; a.rel = 'noopener'; li.append(a); return li; });
  return [
    el('p', '看到哪裡，就選哪一段，不用照順序。', 'note'), ...g.parts.map(partCard), card('基本資料', facts),
    card('資料來源', list(links), el('p', `查詢日期：${g.checked}。開啟連結需要網路。`, 'note'))
  ];
}
let homeScroll = 0;
function route() {
  const p = PLACES.find((x) => x.id === location.hash.slice(1)) || null;
  if (p && !current) homeScroll = scrollY;
  current = p;
  $('home').hidden = !!p; $('detail').hidden = !p;
  if (!p) { unloadAudio(); scrollTo(0, homeScroll); return; }
  $('title').textContent = p.name; $('local').textContent = p.local;
  $('body').replaceChildren(...(p.guide ? guideCards(p.guide) : [card('導覽尚未製作', el('p', '這個景點的導覽還沒做好。請回景點清單，選標示「有導覽」的景點。'))]));
  showAudio(p); scrollTo(0, 0); $('title').focus({ preventScroll: true });
}
$('back').onclick = () => { location.hash = ''; };
addEventListener('hashchange', route);
$('all').append(...PLACES.map((p) => placeButton(p)));
route();
showAll();
