const STORAGE_KEY = 'israel_aquarium_race_v9';
const ADMIN_PIN = '1919';

let gameState = {
  teamName: '',
  step: 0,
  videoDone: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false, 8: false, 9: false },
  s1SelectedCorrect: null,
  s1PhotoDone: false,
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
  c.innerHTML = '';
  for (let i = 0; i < 14; i++) {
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
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState)); } catch (e) {}
  if (typeof syncToSheets === 'function') syncToSheets();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      gameState = { ...gameState, ...JSON.parse(raw) };
    }
  } catch (e) {}
  if (typeof renderScreen === 'function') renderScreen();
}

function fullHardReset() {
  clearInterval(activeTimerInterval);
  Object.values(watchIntervals).forEach(clearInterval);
  try { localStorage.clear(); } catch (e) {}
  try { sessionStorage.clear(); } catch (e) {}
  gameState = {
    teamName: '',
    step: 0,
    videoDone: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false, 8: false, 9: false },
    s1SelectedCorrect: null,
    s1PhotoDone: false,
    s2PhotoDone: false,
    s3TimerEnd: null,
    s4PhotoDone: false,
    s5VideoVerified: false,
    s6PhotoDone: false,
    s7TimerEnd: null,
    s8PhotoDone: false,
    s8SelectedCorrect: null
  };
  isAdminMode = false;
  if (typeof renderScreen === 'function') {
    renderScreen();
    window.scrollTo(0, 0);
  } else {
    location.reload();
  }
}

function resetRace() {
  fullHardReset();
}

function openResetConfirm() {
  const modal = document.getElementById('resetConfirmOverlay');
  if (modal) {
    modal.classList.remove('hidden');
  } else if (confirm('האם אתה בטוח שברצונך לאפס את נתוני הקבוצה?')) {
    fullHardReset();
  }
}

function closeResetConfirm() {
  const modal = document.getElementById('resetConfirmOverlay');
  if (modal) modal.classList.add('hidden');
}

function confirmResetYes() {
  closeResetConfirm();
  fullHardReset();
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
    </section>
  `;
}

function initSinglePlayer(num) {
  if (ytPlayers[num] && typeof ytPlayers[num].destroy === 'function') {
    try { ytPlayers[num].destroy(); } catch (e) {}
  }
  const el = document.getElementById('player' + num);
  if (!el) return;

  if (!window.YT || !window.YT.Player) {
    el.innerHTML = `<iframe id="ytIframe${num}" width="100%" height="100%" src="https://www.youtube.com/embed/${STATIONS[num].videoId}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    setTimeout(() => {
      if (window.YT && window.YT.Player && document.getElementById('ytIframe' + num)) {
        ytPlayers[num] = new YT.Player('ytIframe' + num, {
          events: { onStateChange: (e) => handlePlayerState(num, e) }
        });
      }
    }, 1200);
    return;
  }

  ytPlayers[num] = new YT.Player('player' + num, {
    videoId: STATIONS[num].videoId,
    playerVars: { controls: 1, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, fs: 0 },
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
  if (!p || typeof p.getPlayerState !== 'function') {
    initSinglePlayer(num);
    return;
  }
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
      if (cur > maxWatched[num] + 2.5) {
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
  const inp = document.getElementById('teamNameInput');
  const name = inp ? inp.value.trim() : '';
  const err = document.getElementById('startError');
  if (!name) { if (err) err.style.display = 'block'; return; }
  if (err) err.style.display = 'none';
  gameState.teamName = name;
  gameState.step = 1;
  saveState();
  if (typeof renderScreen === 'function') renderScreen();
}

function advanceStep(nextStep) {
  gameState.step = nextStep;
  saveState();
  if (typeof renderScreen === 'function') renderScreen();
}

function selectS1Option(btn, isCorrect) {
  document.querySelectorAll('#s1Options .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  gameState.s1SelectedCorrect = isCorrect;
  const err = document.getElementById('s1Error');
  if (err) err.style.display = 'none';
}

function submitStation1() {
  const err = document.getElementById('s1Error');
  const hasPhotoEl = document.getElementById('s1CamInput');
  if (hasPhotoEl && !gameState.s1PhotoDone) {
    err.textContent = 'יש לצלם תחילה את דגי השושנון!';
    err.style.display = 'block';
    return;
  }
  if (gameState.s1SelectedCorrect === null) {
    err.textContent = 'אנא בחרו תשובה לפני ההמשך.';
    err.style.display = 'block';
    return;
  }
  if (!gameState.s1SelectedCorrect) {
    err.textContent = 'לא בדיוק... נסו שוב!';
    err.style.display = 'block';
    return;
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
      canvas.width = 200;
      canvas.height = Math.max(1, Math.round((img.height / img.width) * 200));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      let brightSum = 0, blueDom = 0, count = 0;
      for (let i = 0; i < data.length; i += 16) {
        const r = data[i], g = data[i+1], b = data[i+2];
        brightSum += (r + g + b) / 3;
        if (b >= r * 0.9 || g >= r * 0.95) blueDom++;
        count++;
      }
      const avgBr = brightSum / count;
      const waterRatio = blueDom / count;

      if (avgBr > 195 || (avgBr > 130 && waterRatio < 0.35)) {
        err.textContent = 'זו לא נראית כמו תמונת אקווריום (בהיר מדי או ללא מים). כוונו לתצוגה וצלמו שוב!';
        err.style.display = 'block';
        return;
      }

      err.style.display = 'none';
      if (stationNum === 1) gameState.s1PhotoDone = true;
      if (stationNum === 2) gameState.s2PhotoDone = true;
      if (stationNum === 4) gameState.s4PhotoDone = true;
      if (stationNum === 6) gameState.s6PhotoDone = true;
      if (stationNum === 8) gameState.s8PhotoDone = true;

      const imgEl = document.getElementById('s' + stationNum + 'PhotoImg');
      const wrapEl = document.getElementById('s' + stationNum + 'PhotoWrap');
      if (imgEl) imgEl.src = e.target.result;
      if (wrapEl) wrapEl.style.display = 'block';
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
    err.textContent = 'הסתכלו שוב בתצוגה! נסו שוב!';
    err.style.display = 'block';
  }
}

function submitStation4() {
  const err = document.getElementById('s4Error');
  if (!gameState.s4PhotoDone) {
    err.textContent = 'יש לצלם תחילה את האקווריום!';
    err.style.display = 'block';
    return;
  }
  const val = document.getElementById('s4AnswerInput').value.trim().replace(/[.!?,״"']/g, '').replace(/\s+/g, ' ');
  const validKinneret = ['כנרת', 'הכנרת', 'ים הכנרת', 'כינרת', 'הכינרת', 'ים הכינרת'];
  if (validKinneret.includes(val)) {
    advanceStep(5);
  } else {
    err.textContent = 'נסו שוב!';
    err.style.display = 'block';
  }
}

function handleS5Video(event) {
  const file = event.target.files[0];
  const err = document.getElementById('s5Error');
  if (!file) return;
  const url = URL.createObjectURL(file);
  const vid = document.getElementById('s5VidPreview');
  vid.onloadedmetadata = function() {
    if (!vid.duration || vid.duration < 19.5) {
      err.textContent = 'הסרטון קצר מדי (' + Math.round(vid.duration || 0) + ' שניות). חובה לצלם סרטון של לפחות 20 שניות!';
      err.style.display = 'block';
      document.getElementById('s5VidWrap').style.display = 'none';
      document.getElementById('s5CompleteBtn').classList.add('hidden');
      return;
    }
    err.style.display = 'none';
    gameState.s5VideoVerified = true;
    document.getElementById('s5VidWrap').style.display = 'block';
    document.getElementById('s5VidTag').textContent = '✅ הסרטון אומת (' + Math.round(vid.duration) + ' שניות)!';
    document.getElementById('s5CompleteBtn').classList.remove('hidden');
    saveState();
  };
  vid.src = url;
}

function submitStation6() {
  const err = document.getElementById('s6Error');
  if (!gameState.s6PhotoDone) {
    err.textContent = 'יש לצלם תחילה את אקווריום הכרישים!';
    err.style.display = 'block';
    return;
  }
  const inp = document.getElementById('s6JellyInput');
  const val = inp ? inp.value.trim().replace(/[.!?,״"']/g, '') : '';
  if (val.includes('מדוזה') || val.includes('מדוזות')) {
    if (err) err.style.display = 'none';
    advanceStep(7);
  } else {
    err.textContent = 'נסו שוב! חפשו שוב סביבכם!';
    err.style.display = 'block';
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
  return tokens.every(tok => /^\d+$/.test(tok) || numberWords.has(tok) || (tok.startsWith('ו') && numberWords.has(tok.slice(1))));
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
    err.textContent = 'יש לצלם תחילה את אקווריום האלמוגים!';
    err.style.display = 'block';
    return;
  }
  if (gameState.s8SelectedCorrect === null) {
    err.textContent = 'אנא בחרו תשובה לפני ההמשך.';
    err.style.display = 'block';
    return;
  }
  if (!gameState.s8SelectedCorrect) {
    err.textContent = 'לא בדיוק... נסו שוב!';
    err.style.display = 'block';
    return;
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
    const codeInp = document.getElementById('adminCodeInput');
    if (codeInp) codeInp.value = '';
    document.getElementById('adminError').style.display = 'none';
  }
}

function verifyAdminCode() {
  const inp = document.getElementById('adminCodeInput');
  const val = inp ? inp.value.trim() : '';
  if (inp) inp.value = '';
  if (val === ADMIN_PIN) {
    isAdminMode = true;
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(n => unlockVideo(n));
    document.getElementById('adminLoginView').classList.add('hidden');
    document.getElementById('adminControlsView').classList.remove('hidden');
    if (typeof loadAdminTeams === 'function') loadAdminTeams();
  } else {
    document.getElementById('adminError').style.display = 'block';
  }
}

function closeAdminModal() {
  const inp = document.getElementById('adminCodeInput');
  if (inp) inp.value = '';
  document.getElementById('adminModalOverlay').classList.add('hidden');
}

function adminJump(num) {
  if (!gameState.teamName) gameState.teamName = 'צוות בדיקה';
  gameState.step = num;
  saveState();
  if (typeof renderScreen === 'function') renderScreen();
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

(function loadYtApi() {
  if (document.querySelector('script[src*="youtube.com/iframe_api"]')) return;
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
})();
