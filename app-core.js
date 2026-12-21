const STORAGE_KEY = 'israel_aquarium_race_v10';
const ADMIN_PIN = '1919';

let gameState = {
  teamName: '',
  step: -1,
  videoDone: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false, 8: false, 9: false },
  s1PhotoDone: false,
  s1SelectedCorrect: null,
  s2PhotoDone: false,
  s3TimerEnd: null,
  s4PhotoDone: false,
  s5VideoVerified: false,
  s6PhotoDone: false,
  s7TimerEnd: null,
  s8PhotoDone: false,
  s8SelectedCorrect: null
};

let isAdminMode = false;
let ytPlayers = {};
let maxWatched = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
let watchIntervals = {};
let activeTimerInterval = null;
let logoTapCount = 0;
let logoTapTimer = null;

function initBubbles() {
  const c = document.getElementById('bgBubbles');
  if (!c) return;
  for (let i = 0; i < 16; i++) {
    const b = document.createElement('div');
    b.className = 'bg-bubble';
    const s = Math.random() * 20 + 8;
    b.style.width = s + 'px';
    b.style.height = s + 'px';
    b.style.left = Math.random() * 100 + '%';
    b.style.animationDuration = (Math.random() * 10 + 8) + 's';
    b.style.animationDelay = (Math.random() * 6) + 's';
    c.appendChild(b);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try { gameState = { ...gameState, ...JSON.parse(raw) }; } catch (e) {}
  }
  renderScreen();
}

function buildStationCard(num) {
  const st = STATIONS[num];
  return `
    <section class="main-card" id="screenStation${num}">
      <div class="badge-pill">${st.badge}</div>
      <h2 id="s${num}Title">${st.title}</h2>
      <p class="desc" id="s${num}Desc">${st.desc}</p>

      <div class="media-stage">
        <div id="s${num}VideoBox" class="video-box">
          <div class="video-shield" onclick="togglePlay(${num})"></div>
          <div id="player${num}"></div>
        </div>
        <div id="s${num}AquariumBox" class="aquarium-scene ${st.sceneClass} hidden">
          ${st.sceneSvg}
        </div>
      </div>

      <div id="s${num}VideoControls" class="btn-stack">
        <button class="btn btn-primary" id="s${num}PlayBtn" onclick="togglePlay(${num})">▶️ הפעלה / השהיה</button>
        <div class="video-lock-notice" id="s${num}LockStatus">${st.unlockLabel}</div>
        <button class="btn btn-gold hidden" id="s${num}NextToQBtn" onclick="openStationMission(${num})">${st.nextBtnLabel}</button>
      </div>

      <div id="s${num}MissionArea" class="hidden">
        ${st.missionHtml}
        <div class="btn-stack">
          <button class="btn btn-secondary" onclick="showStationVideo(${num})">🔄 צפייה שנית בסרטון</button>
        </div>
        <div class="feedback-box feedback-error" id="s${num}Error"></div>
      </div>

      <div class="live-board" id="s${num}LiveBoard">
        <h4><span>📊 טבלת הקבוצות החיה</span><span style="font-size:0.75rem; color:#64748b;">מתעדכן אוטומטית</span></h4>
        <div class="live-board-rows">טוען נתונים...</div>
      </div>
    </section>
  `;
}

function renderScreen() {
  clearInterval(activeTimerInterval);
  if (typeof stopFireworks === 'function') stopFireworks();
  const root = document.getElementById('appRoot');
  const badge = document.getElementById('headerTeamBadge');
  const progWrap = document.getElementById('progressWrapper');
  const progFill = document.getElementById('progressFill');
  const progLabel = document.getElementById('progressLabel');
  const progPct = document.getElementById('progressPercent');

  if (gameState.teamName) {
    badge.textContent = 'קבוצה: ' + gameState.teamName;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (gameState.step === -1 && typeof renderPinhasIntroScreen === 'function') {
    progWrap.style.display = 'none';
    root.innerHTML = renderPinhasIntroScreen();
    if (typeof syncSheet === 'function') syncSheet('get');
  } else if (gameState.step <= 0) {
    progWrap.style.display = 'none';
    root.innerHTML = `
      <section class="main-card">
        <div class="screen-logo-wrap">
          <img src="logo.png" alt="לוגו אקווריום ישראל" />
        </div>
        <div class="badge-pill">🏁 הזנקת המירוץ</div>
        <h2>ברוכים הבאים למירוץ הגדול באקווריום ישראל!</h2>
        <p class="desc">בכל תחנה תצפו בסרטון מיוחד עד סופו, תגלו סודות מרתקים על עולם הים ותבצעו משימה שתפתח לכם את הרמז לתחנה הבאה.</p>
        <div class="input-group">
          <label for="teamNameInput">הזינו את שם הקבוצה שלכם:</label>
          <input type="text" id="teamNameInput" placeholder="לדוגמה: הכרישים של ירושלים" maxlength="30" />
        </div>
        <button class="btn btn-gold" onclick="startGame()">
          <img src="pinhas.png" alt="פנחס" class="btn-pinhas-icon" onerror="this.style.display='none'" />
          צאו לדרך! 🚀
        </button>
        <div class="feedback-box feedback-error" id="startError">יש להזין שם קבוצה כדי להתחיל במירוץ.</div>
        <div class="live-board">
          <h4><span>📊 קבוצות שכבר במירוץ</span><span style="font-size:0.75rem; color:#64748b;">חי</span></h4>
          <div class="live-board-rows">טוען נתונים...</div>
        </div>
      </section>
    `;
    if (typeof syncSheet === 'function') syncSheet('get');
  } else if (gameState.step >= 1 && gameState.step <= 9) {
    const s = gameState.step;
    progWrap.style.display = 'block';
    const pct = Math.round(((s - 1) / 9) * 100) + 5;
    progLabel.textContent = `תחנה ${s} מתוך 9`;
    progPct.textContent = pct + '%';
    progFill.style.width = pct + '%';

    root.innerHTML = buildStationCard(s);
    initSinglePlayer(s);
    if (gameState.videoDone[s] || isAdminMode) {
      unlockVideo(s);
    }
    if (typeof syncSheet === 'function') syncSheet('update', s);
  } else {
    progWrap.style.display = 'block';
    progLabel.textContent = 'הושלם!';
    progPct.textContent = '100%';
    progFill.style.width = '100%';
    root.innerHTML = typeof renderFinishScreen === 'function' ? renderFinishScreen() : '';
    if (typeof startFireworks === 'function') startFireworks();
    if (typeof syncSheet === 'function') syncSheet('update', 10);
  }
}

function goToTeamSetup() {
  gameState.step = 0;
  saveState();
  renderScreen();
}

function initSinglePlayer(num) {
  if (ytPlayers[num] && typeof ytPlayers[num].destroy === 'function') {
    try { ytPlayers[num].destroy(); } catch (e) {}
  }
  if (!window.YT || !window.YT.Player) return;
  ytPlayers[num] = new YT.Player('player' + num, {
    videoId: STATIONS[num].videoId,
    playerVars: { controls: 0, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, fs: 0 },
    events: { onStateChange: (e) => handlePlayerState(num, e) }
  });
}

function onYouTubeIframeAPIReady() {
  if (gameState.step >= 1 && gameState.step <= 9) {
    initSinglePlayer(gameState.step);
  }
}

function togglePlay(num) {
  const p = ytPlayers[num];
  if (!p || typeof p.getPlayerState !== 'function') return;
  if (p.getPlayerState() === YT.PlayerState.PLAYING) p.pauseVideo();
  else p.playVideo();
}

function handlePlayerState(num, event) {
  const p = ytPlayers[num];
  const btn = document.getElementById('s' + num + 'PlayBtn');
  if (event.data === YT.PlayerState.PLAYING) {
    if (btn) btn.textContent = '⏸️ השהה סרטון';
    clearInterval(watchIntervals[num]);
    watchIntervals[num] = setInterval(() => {
      if (!p || typeof p.getCurrentTime !== 'function') return;
      const cur = p.getCurrentTime();
      const dur = p.getDuration();
      if (cur > maxWatched[num] + 2) {
        p.seekTo(maxWatched[num], true);
      } else {
        maxWatched[num] = Math.max(maxWatched[num], cur);
      }
      if (dur > 0 && maxWatched[num] >= dur - 1.5) {
        unlockVideo(num);
      }
    }, 500);
  } else if (event.data === YT.PlayerState.ENDED) {
    if (btn) btn.textContent = '▶️ הפעל שוב';
    clearInterval(watchIntervals[num]);
    unlockVideo(num);
  } else {
    if (btn) btn.textContent = '▶️ המשך צפייה';
    clearInterval(watchIntervals[num]);
  }
}

function unlockVideo(num) {
  gameState.videoDone[num] = true;
  const lockEl = document.getElementById('s' + num + 'LockStatus');
  const nextBtn = document.getElementById('s' + num + 'NextToQBtn');
  if (lockEl) lockEl.classList.add('hidden');
  if (nextBtn) nextBtn.classList.remove('hidden');
  saveState();
}

function showStationVideo(num) {
  clearInterval(activeTimerInterval);
  document.getElementById('s' + num + 'VideoBox').classList.remove('hidden');
  document.getElementById('s' + num + 'AquariumBox').classList.add('hidden');
  document.getElementById('s' + num + 'VideoControls').classList.remove('hidden');
  document.getElementById('s' + num + 'MissionArea').classList.add('hidden');
}

function openStationMission(num) {
  const p = ytPlayers[num];
  if (p && typeof p.pauseVideo === 'function') p.pauseVideo();

  if (num === 9) {
    advanceStep(10);
    return;
  }

  document.getElementById('s' + num + 'VideoBox').classList.add('hidden');
  document.getElementById('s' + num + 'AquariumBox').classList.remove('hidden');
  document.getElementById('s' + num + 'VideoControls').classList.add('hidden');
  document.getElementById('s' + num + 'MissionArea').classList.remove('hidden');

  if (num === 3) {
    if (!gameState.s3TimerEnd) {
      gameState.s3TimerEnd = Date.now() + 180 * 1000;
      saveState();
    }
    runCountdown('s3TimerDisplay', 's3TimerSub', 's3QuestionWrap', 's3AnswerInput', 's3SubmitBtn', 's3TimerEnd', 'בדיקת תשובה והמשך לתחנה 4 ✅');
  } else if (num === 7) {
    if (!gameState.s7TimerEnd) {
      gameState.s7TimerEnd = Date.now() + 30 * 1000;
      saveState();
    }
    runCountdown('s7TimerDisplay', 's7TimerSub', 's7QuestionWrap', 's7AnswerInput', 's7SubmitBtn', 's7TimerEnd', 'שליחת תשובה והמשך לתחנה 8 ✅');
  }
}

function runCountdown(dispId, subId, wrapId, inpId, btnId, stateKey, unlockedBtnText) {
  clearInterval(activeTimerInterval);
  const tick = () => {
    const rem = gameState[stateKey] - Date.now();
    const disp = document.getElementById(dispId);
    if (!disp) { clearInterval(activeTimerInterval); return; }
    if (rem <= 0) {
      clearInterval(activeTimerInterval);
      disp.textContent = '00:00';
      document.getElementById(subId).textContent = 'הזמן הסתיים! כעת ניתן לענות על השאלה';
      document.getElementById(wrapId).classList.add('unlocked');
      const inp = document.getElementById(inpId);
      const btn = document.getElementById(btnId);
      inp.disabled = false;
      inp.placeholder = 'הקלידו את תשובתכם כאן...';
      btn.disabled = false;
      btn.textContent = unlockedBtnText;
      return;
    }
    const sec = Math.ceil(rem / 1000);
    disp.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  };
  tick();
  activeTimerInterval = setInterval(tick, 250);
}

function startGame() {
  const name = document.getElementById('teamNameInput').value.trim();
  const err = document.getElementById('startError');
  if (!name) { err.style.display = 'block'; return; }
  err.style.display = 'none';
  gameState.teamName = name;
  gameState.step = 1;
  saveState();
  renderScreen();
}

function advanceStep(nextStep) {
  gameState.step = nextStep;
  saveState();
  renderScreen();
}

function selectS1Option(btn, isCorrect) {
  document.querySelectorAll('#s1Options .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  gameState.s1SelectedCorrect = isCorrect;
  document.getElementById('s1Error').style.display = 'none';
}

function submitStation1() {
  const err = document.getElementById('s1Error');
  if (!gameState.s1PhotoDone) {
    err.textContent = 'יש לצלם תחילה את דגי השושנון!'; err.style.display = 'block'; return;
  }
  if (gameState.s1SelectedCorrect === null) {
    err.textContent = 'אנא בחרו תשובה לפני ההמשך.'; err.style.display = 'block'; return;
  }
  if (!gameState.s1SelectedCorrect) {
    err.textContent = 'לא בדיוק... נסו שוב!'; err.style.display = 'block'; return;
  }
  advanceStep(2);
}

function handleAquariumPhoto(event, stationNum) {
  const file = event.target.files[0];
  const err = document.getElementById('s' + stationNum + 'Error');
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = 240;
      canvas.height = Math.max(1, Math.round((img.height / img.width) * 240));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      let brightSum = 0, blueDomCount = 0, colorfulCount = 0, count = 0;
      for (let i = 0; i < data.length; i += 16) {
        const r = data[i], g = data[i+1], b = data[i+2];
        const lum = (r + g + b) / 3;
        brightSum += lum;
        if (b > r + 10 && b >= g - 8) blueDomCount++;
        if (Math.max(r, g, b) - Math.min(r, g, b) > 35) colorfulCount++;
        count++;
      }
      const avgBr = brightSum / count;
      const blueRatio = blueDomCount / count;
      const colorRatio = colorfulCount / count;

      const isAquariumLike = (avgBr >= 4 && avgBr <= 155) && (blueRatio >= 0.22 || (avgBr <= 95 && colorRatio >= 0.18));
      if (!isAquariumLike) {
        err.textContent = 'התמונה מוארת מדי או לא נראית כמו תצוגת מים/דגים. כוונו אל האקווריום וצלמו שוב!';
        err.style.display = 'block';
        return;
      }

      err.style.display = 'none';
      if (stationNum === 1) gameState.s1PhotoDone = true;
      if (stationNum === 2) gameState.s2PhotoDone = true;
      if (stationNum === 4) gameState.s4PhotoDone = true;
      if (stationNum === 6) gameState.s6PhotoDone = true;
      if (stationNum === 8) gameState.s8PhotoDone = true;

      document.getElementById('s' + stationNum + 'PhotoImg').src = e.target.result;
      document.getElementById('s' + stationNum + 'PhotoWrap').style.display = 'block';
      const compBtn = document.getElementById('s' + stationNum + 'CompleteBtn');
      if (compBtn) compBtn.classList.remove('hidden');
      saveState();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function submitStation3() {
  const val = document.getElementById('s3AnswerInput').value.trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  const err = document.getElementById('s3Error');
  if (val.includes('יותר')) {
    advanceStep(4);
  } else {
    err.textContent = 'הסתכלו שוב בתצוגה! נסו שוב!'; err.style.display = 'block';
  }
}

function submitStation4() {
  const err = document.getElementById('s4Error');
  if (!gameState.s4PhotoDone) {
    err.textContent = 'יש לצלם תחילה את האקווריום!'; err.style.display = 'block'; return;
  }
  const val = document.getElementById('s4AnswerInput').value.trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  const validKinneret = ['כנרת', 'הכנרת', 'ים הכנרת', 'כינרת', 'הכינרת', 'ים הכינרת'];
  if (validKinneret.includes(val)) {
    advanceStep(5);
  } else {
    err.textContent = 'נסו שוב!'; err.style.display = 'block';
  }
}

function handleS5Video(event) {
  const file = event.target.files[0];
  const err = document.getElementById('s5Error');
  if (!file) return;
  const url = URL.createObjectURL(file);
  const vid = document.getElementById('s5VidPreview');
  vid.onloadedmetadata = function() {
    if (!vid.duration || isNaN(vid.duration) || vid.duration < 20) {
      err.textContent = 'הסרטון קצר מדי (' + Math.floor(vid.duration || 0) + ' שניות). חובה לצלם סרטון של 20 שניות לפחות!';
      err.style.display = 'block';
      document.getElementById('s5VidWrap').style.display = 'none';
      document.getElementById('s5CompleteBtn').classList.add('hidden');
      return;
    }
    err.style.display = 'none';
    gameState.s5VideoVerified = true;
    document.getElementById('s5VidWrap').style.display = 'block';
    document.getElementById('s5VidTag').textContent = '✅ הסרטון אומת (' + Math.floor(vid.duration) + ' שניות)!';
    document.getElementById('s5CompleteBtn').classList.remove('hidden');
    saveState();
  };
  vid.src = url;
}

function submitStation6() {
  const err = document.getElementById('s6Error');
  if (!gameState.s6PhotoDone) {
    err.textContent = 'יש לצלם תחילה את אקווריום הכרישים!'; err.style.display = 'block'; return;
  }
  const val = document.getElementById('s6JellyInput').value.trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  if (['מדוזה', 'מדוזות', 'המדוזה', 'המדוזות', 'של מדוזות', 'של מדוזה'].includes(val)) {
    advanceStep(7);
  } else {
    err.textContent = 'נסו שוב! חפשו שוב סביבכם!'; err.style.display = 'block';
  }
}

function isValidFishNumber(rawInput) {
  const clean = rawInput.trim().replace(/[.!?,״"'־-]/g, ' ').replace(/\s+/g, ' ');
  if (!clean) return false;
  if (/^\d+$/.test(clean)) return true;

  const numberWords = new Set([
    'אפס', 'אחד', 'אחת', 'שניים', 'שתיים', 'שני', 'שתי', 'שלוש', 'שלושה',
    'ארבע', 'ארבעה', 'חמש', 'חמישה', 'שש', 'שישה', 'שבע', 'שבעה',
    'שמונה', 'תשע', 'תשעה', 'עשר', 'עשרה', 'עשרים', 'שלושים', 'ארבעים',
    'חמישים', 'שישים', 'שבעים', 'שמונים', 'תשעים', 'מאה', 'מאתיים', 'מאות',
    'אלף', 'אלפיים', 'אלפים', 'הרבה'
  ]);

  const tokens = clean.split(' ');
  return tokens.every(tok => {
    if (/^\d+$/.test(tok)) return true;
    if (numberWords.has(tok)) return true;
    if (tok.startsWith('ו') && numberWords.has(tok.slice(1))) return true;
    return false;
  });
}

function submitStation7() {
  const val = document.getElementById('s7AnswerInput').value;
  const err = document.getElementById('s7Error');
  if (isValidFishNumber(val)) {
    advanceStep(8);
  } else {
    err.textContent = 'כתבו את מספר הדגים!';
    err.style.display = 'block';
  }
}

function selectS8Option(btn, isCorrect) {
  document.querySelectorAll('#s8Options .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  gameState.s8SelectedCorrect = isCorrect;
  document.getElementById('s8Error').style.display = 'none';
}

function submitStation8() {
  const err = document.getElementById('s8Error');
  if (!gameState.s8PhotoDone) {
    err.textContent = 'יש לצלם תחילה את אקווריום האלמוגים!'; err.style.display = 'block'; return;
  }
  if (gameState.s8SelectedCorrect === null) {
    err.textContent = 'אנא בחרו תשובה לפני ההמשך.'; err.style.display = 'block'; return;
  }
  if (!gameState.s8SelectedCorrect) {
    err.textContent = 'לא בדיוק... נסו שוב!'; err.style.display = 'block'; return;
  }
  advanceStep(9);
}

function handleLogoTap() {
  logoTapCount++;
  clearTimeout(logoTapTimer);
  logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 1800);
  if (logoTapCount >= 5) {
    logoTapCount = 0;
    document.getElementById('adminModalOverlay').classList.remove('hidden');
    document.getElementById('adminLoginView').classList.remove('hidden');
    document.getElementById('adminControlsView').classList.add('hidden');
    document.getElementById('adminCodeInput').value = '';
    document.getElementById('adminError').style.display = 'none';
  }
}

function verifyAdminCode() {
  const inp = document.getElementById('adminCodeInput');
  const entered = inp.value.trim();
  inp.value = '';
  if (entered === ADMIN_PIN) {
    isAdminMode = true;
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(n => unlockVideo(n));
    document.getElementById('adminLoginView').classList.add('hidden');
    document.getElementById('adminControlsView').classList.remove('hidden');
    if (typeof syncSheet === 'function') syncSheet('get');
  } else {
    document.getElementById('adminError').style.display = 'block';
  }
}

function closeAdminModal() {
  document.getElementById('adminCodeInput').value = '';
  document.getElementById('adminModalOverlay').classList.add('hidden');
}

function adminJump(num) {
  if (!gameState.teamName) gameState.teamName = 'צוות בדיקה';
  gameState.step = num;
  saveState();
  renderScreen();
  closeAdminModal();
}

function adminUnlockCurrent() {
  const s = gameState.step;
  if (s >= 1 && s <= 9) unlockVideo(s);
  if (s === 3) {
    gameState.s3TimerEnd = Date.now() - 1000;
    runCountdown('s3TimerDisplay', 's3TimerSub', 's3QuestionWrap', 's3AnswerInput', 's3SubmitBtn', 's3TimerEnd', 'בדיקת תשובה והמשך לתחנה 4 ✅');
  }
  if (s === 7) {
    gameState.s7TimerEnd = Date.now() - 1000;
    runCountdown('s7TimerDisplay', 's7TimerSub', 's7QuestionWrap', 's7AnswerInput', 's7SubmitBtn', 's7TimerEnd', 'שליחת תשובה והמשך לתחנה 8 ✅');
  }
  saveState();
  closeAdminModal();
}

function askResetConfirm() {
  document.getElementById('resetConfirmModal').classList.remove('hidden');
}

function closeResetConfirm() {
  document.getElementById('resetConfirmModal').classList.add('hidden');
}

function confirmResetYes() {
  clearInterval(activeTimerInterval);
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}
