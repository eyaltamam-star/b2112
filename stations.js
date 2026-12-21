const PINHAS_MINI_ICON = '<img src="pinhas.png" alt="פנחס" style="width:24px;height:24px;border-radius:50%;object-fit:cover;border:1.5px solid #fff;vertical-align:middle;" />';

const STATIONS = {
  1: {
    badge: '📍 תחנה 1: שונית האלמוגים',
    title: 'צפו בסרטון וגלו את סוד השושנון',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: '6L0zIddx_MM',
    unlockLabel: '🔒 המשימה והשאלה נפתחות בסוף הסרטון',
    nextBtnLabel: 'מעבר לצילום ולשאלה 🐠',
    sceneClass: 'scene-clownfish',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:24%; animation-duration:9s;">
        <svg width="74" height="42" viewBox="0 0 80 46">
          <path d="M18 23 C28 8, 52 8, 64 23 C52 38, 28 38, 18 23 Z" fill="#ff6b00"/>
          <path d="M18 23 L6 12 L8 34 Z" fill="#ff6b00"/>
          <path d="M33 11 Q36 23 33 35 L39 35 Q42 23 39 11 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M49 13 Q52 23 49 33 L54 33 Q57 23 54 13 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="57" cy="20" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:54%; animation-duration:11s; animation-delay:1.5s;">
        <svg width="62" height="36" viewBox="0 0 80 46" style="transform:scaleX(-1);">
          <path d="M18 23 C28 8, 52 8, 64 23 C52 38, 28 38, 18 23 Z" fill="#ff7b00"/>
          <path d="M18 23 L6 12 L8 34 Z" fill="#ff7b00"/>
          <path d="M33 11 Q36 23 33 35 L39 35 Q42 23 39 11 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M49 13 Q52 23 49 33 L54 33 Q57 23 54 13 Z" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="57" cy="20" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <svg style="position:absolute; bottom:16px; right:18px;" width="58" height="44" viewBox="0 0 60 45">
        <path d="M10 45 Q5 20 14 10 Q18 25 22 45" fill="#f472b6"/>
        <path d="M20 45 Q22 14 30 6 Q34 24 34 45" fill="#ec4899"/>
        <path d="M32 45 Q40 16 48 12 Q46 28 46 45" fill="#db2777"/>
      </svg>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.12rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את דגי השושנון! 📸</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:12px;">כוונו את המצלמה אל תצוגת דגי השושנון וצלמו תמונה.</p>
        <input type="file" id="s1CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 1)" />
        <button class="btn btn-primary" onclick="document.getElementById('s1CamInput').click()">📷 פתיחת מצלמה וצילום השושנון</button>
        <div class="photo-preview-wrap" id="s1PhotoWrap">
          <img id="s1PhotoImg" alt="דגי השושנון" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <h3 style="font-size:1.1rem; color:var(--ocean-mid); margin-bottom:12px;">מה הסיבה להתנהגות של דגי השושנון (נמו)?</h3>
      <div class="options-list" id="s1Options">
        <button class="option-btn" onclick="selectS1Option(this, false)">מכיוון שהמים באקווריום קרים מדי עבורם</button>
        <button class="option-btn" onclick="selectS1Option(this, true)">מכיוון שאין להם שושנה</button>
        <button class="option-btn" onclick="selectS1Option(this, false)">מכיוון שהם מחפשים מזון בקרקעית החולית</button>
        <button class="option-btn" onclick="selectS1Option(this, false)">מכיוון שהם מפחדים מדגי האלמוגים האחרים</button>
      </div>
      <button class="btn btn-gold" onclick="submitStation1()">${PINHAS_MINI_ICON} שליחה לפנחס והמשך לתחנה 2 ✅</button>
    `
  },
  2: {
    badge: '📍 תחנה 2: התצוגה המרכזית',
    title: 'צפו בסרטון וגלו את המשימה הבאה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'HByYRMDAYbo',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר למשימת הצילום 📸',
    sceneClass: 'scene-big-tank',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:16%; animation-duration:12s;">
        <svg width="115" height="48" viewBox="0 0 130 54">
          <path d="M18 28 C38 14, 82 14, 114 27 C92 38, 45 38, 18 28 Z" fill="#64748b"/>
          <path d="M26 29 C48 36, 86 35, 110 27 C86 32, 48 32, 26 29 Z" fill="#cbd5e1"/>
          <path d="M58 17 L68 3 L78 18 Z" fill="#475569"/>
          <path d="M22 28 L4 12 L12 28 L5 42 Z" fill="#475569"/>
          <circle cx="104" cy="24" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:52%; animation-duration:10.5s; animation-delay:1s;">
        <svg width="115" height="44" viewBox="0 0 130 48">
          <path d="M84 24 Q108 20 126 25" stroke="#7c8ea3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <path d="M14 24 C32 7, 66 7, 88 24 C66 41, 32 41, 14 24 Z" fill="#64748b"/>
          <path d="M24 24 C40 13, 62 13, 80 24 C62 35, 40 35, 24 24 Z" fill="#94a3b8"/>
          <circle cx="28" cy="20" r="2" fill="#0f172a"/>
          <circle cx="28" cy="28" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-right" style="top:38%; animation-duration:7.5s; animation-delay:2s;">
        <svg width="85" height="36" viewBox="0 0 90 40">
          <g fill="#e2e8f0">
            <path d="M12 10 Q22 4 30 10 Q22 16 12 10 L6 6 L6 14 Z"/>
            <path d="M36 18 Q46 12 54 18 Q46 24 36 18 L30 14 L30 22 Z"/>
            <path d="M18 28 Q28 22 36 28 Q28 34 18 28 L12 24 L12 32 Z"/>
          </g>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.15rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את התצוגה הגדולה ביותר באקווריום!</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">עמדו מול האקווריום המרכזי הגדול וצלמו תמונה.</p>
        <input type="file" id="s2CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 2)" />
        <button class="btn btn-primary" onclick="document.getElementById('s2CamInput').click()">📷 פתיחת מצלמה וצילום התצוגה</button>
        <div class="photo-preview-wrap" id="s2PhotoWrap">
          <img id="s2PhotoImg" alt="תצוגת האקווריום" />
          <div class="photo-verified-tag">✅ התצוגה אומתה בהצלחה!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="s2CompleteBtn" onclick="advanceStep(3)">${PINHAS_MINI_ICON} שליחת התמונה לפנחס והמשך לתחנה 3 🦈</button>
    `
  },
  3: {
    badge: '📍 תחנה 3: תצפית כרישים',
    title: 'צפו בסרטון לפני משימת התצפית',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'AyYFR_G7tpM',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'התחלת תצפית כרישים (3 דקות) ⏱️',
    sceneClass: 'scene-shark-night',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:28%; animation-duration:9.5s;">
        <svg width="150" height="64" viewBox="0 0 150 64">
          <path d="M20 34 C46 14, 98 14, 134 32 C108 46, 52 46, 20 34 Z" fill="#475569"/>
          <path d="M30 35 C56 44, 102 43, 129 32 C102 38, 56 38, 30 35 Z" fill="#cbd5e1"/>
          <path d="M68 19 L80 2 L92 20 Z" fill="#334155"/>
          <path d="M24 34 L4 14 L14 34 L6 52 Z" fill="#334155"/>
          <path d="M84 37 L72 55 L96 38 Z" fill="#334155"/>
          <circle cx="123" cy="28" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="stopwatch-card">
        <div class="pulse-instruction">🦈 עקבו אחר תנועת הכרישים</div>
        <div class="timer-digits" id="s3TimerDisplay">03:00</div>
        <div class="timer-sub" id="s3TimerSub">השאלה תיפתח למענה מיד עם סיום הספירה לאחור</div>
      </div>
      <div id="s3QuestionWrap" class="locked-question-box">
        <div class="input-group">
          <label for="s3AnswerInput" style="font-size:1.05rem;">הכרישים פעילים יותר או פחות בלילה?</label>
          <input type="text" id="s3AnswerInput" placeholder="המתינו לסיום הסטופר..." disabled />
        </div>
        <button class="btn btn-primary" id="s3SubmitBtn" onclick="submitStation3()" disabled>🔒 המענה ייפתח בסיום הסטופר</button>
      </div>
    `
  },
  4: {
    badge: '📍 תחנה 4: מים מתוקים',
    title: 'צפו בסרטון וגלו את התצוגה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'gN1O02P8J7Y',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר למשימת הצילום והשאלה 📸',
    sceneClass: 'scene-kinneret',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="swim-right" style="top:25%; animation-duration:9s;">
        <svg width="88" height="48" viewBox="0 0 90 50">
          <path d="M18 25 C32 8, 62 8, 78 25 C62 42, 32 42, 18 25 Z" fill="#52796f"/>
          <path d="M18 25 L5 13 L8 37 Z" fill="#354f52"/>
          <path d="M35 12 L48 5 L58 13 Z" fill="#354f52"/>
          <circle cx="69" cy="21" r="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:56%; animation-duration:11s; animation-delay:1s;">
        <svg width="110" height="44" viewBox="0 0 115 46">
          <path d="M16 23 C36 12, 76 13, 102 22 C82 32, 38 33, 16 23 Z" fill="#4a5759"/>
          <path d="M16 23 Q8 14 2 12 M16 25 Q6 26 1 30" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/>
          <circle cx="24" cy="20" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.12rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את האקווריום!</h3>
        <input type="file" id="s4CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 4)" />
        <button class="btn btn-primary" onclick="document.getElementById('s4CamInput').click()">📷 פתיחת מצלמה וצילום האקווריום</button>
        <div class="photo-preview-wrap" id="s4PhotoWrap">
          <img id="s4PhotoImg" alt="תצוגת מים מתוקים" />
          <div class="photo-verified-tag">✅ התמונה צולמה בהצלחה!</div>
        </div>
      </div>
      <div class="input-group">
        <label for="s4AnswerInput" style="font-size:1.05rem;">איזו תצוגה זו?</label>
        <input type="text" id="s4AnswerInput" placeholder="הקלידו את שם התצוגה..." />
      </div>
      <button class="btn btn-gold" onclick="submitStation4()">${PINHAS_MINI_ICON} שליחה לפנחס והמשך לתחנה 5 ✅</button>
    `
  },
  5: {
    badge: '📍 תחנה 5: מנוחת הדגים',
    title: 'צפו בסרטון לפני משימת הווידאו',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: '9AMba-oe_KI',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר למשימת צילום הווידאו 🎥',
    sceneClass: 'scene-sleep',
    sceneSvg: `
      <div class="light-rays"></div>
      <div class="sleep-bob" style="top:24%; right:16%;">
        <span class="zzz-float" style="top:-12px; right:10px; font-size:0.9rem; animation-delay:0s;">Z</span>
        <span class="zzz-float" style="top:-22px; right:20px; font-size:1.15rem; animation-delay:0.9s;">z</span>
        <span class="zzz-float" style="top:-34px; right:32px; font-size:1.4rem; animation-delay:1.8s;">Z</span>
        <svg width="88" height="48" viewBox="0 0 90 50">
          <path d="M18 25 C32 8, 62 8, 78 25 C62 42, 32 42, 18 25 Z" fill="#52796f"/>
          <path d="M18 25 L5 13 L8 37 Z" fill="#354f52"/>
          <path d="M64 21 Q68 24 72 21" stroke="#0f172a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="sleep-bob" style="bottom:22px; left:14%; animation-delay:1.2s;">
        <span class="zzz-float" style="top:-10px; left:14px; font-size:0.95rem; animation-delay:0.4s;">Z</span>
        <span class="zzz-float" style="top:-22px; left:26px; font-size:1.2rem; animation-delay:1.3s;">z</span>
        <span class="zzz-float" style="top:-34px; left:38px; font-size:1.45rem; animation-delay:2.2s;">Z</span>
        <svg width="115" height="44" viewBox="0 0 115 46">
          <path d="M16 23 C36 12, 76 13, 102 22 C82 32, 38 33, 16 23 Z" fill="#4a5759"/>
          <path d="M16 23 Q8 14 2 12 M16 25 Q6 26 1 30" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M21 20 Q25 23 29 20" stroke="#0f172a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.12rem; color:var(--ocean-deep); margin-bottom:6px;">משימת וידאו: יש לצלם סרטון של לפחות 20 שניות!</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">פתחו את המצלמה במצב וידאו וצלמו סרטון באורך 20 שניות ומעלה.</p>
        <input type="file" id="s5VidInput" accept="video/*" capture="environment" class="hidden" onchange="handleS5Video(event)" />
        <button class="btn btn-primary" onclick="document.getElementById('s5VidInput').click()">🎥 פתיחת מצלמת וידאו (מינימום 20 שניות)</button>
        <div class="photo-preview-wrap" id="s5VidWrap">
          <video id="s5VidPreview" controls playsinline></video>
          <div class="photo-verified-tag" id="s5VidTag">✅ הסרטון אומת!</div>
        </div>
      </div>
      <button class="btn btn-gold hidden" id="s5CompleteBtn" onclick="advanceStep(6)">${PINHAS_MINI_ICON} שליחת הסרטון לפנחס והמשך לתחנה 6 🦈</button>
    `
  },
  6: {
    badge: '📍 תחנה 6: תצוגה עם 5 כרישים',
    title: 'צפו בסרטון לפני משימת הצילום',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'I5dj-ZEdEh0',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר לתצוגה עם 5 כרישים 📸',
    sceneClass: 'scene-reef-night',
    sceneSvg: `
      <svg style="position:absolute; bottom:18px; left:8%; z-index:1;" width="80" height="55" viewBox="0 0 80 55">
        <path d="M15 55 L15 28 Q5 20 10 12 Q16 18 20 25 L24 10 Q30 8 30 18 L34 32 Q44 22 48 16 Q52 24 42 38 L42 55 Z" fill="#1e293b"/>
      </svg>
      <svg style="position:absolute; bottom:18px; right:10%; z-index:1;" width="75" height="50" viewBox="0 0 80 55">
        <path d="M25 55 L25 22 Q18 12 24 6 Q30 14 33 24 L42 12 Q48 16 42 28 L52 22 Q56 30 44 38 L44 55 Z" fill="#17253b"/>
      </svg>
      <div class="swim-right" style="top:12%; animation-duration:9.5s;">
        <svg width="95" height="40" viewBox="0 0 120 50">
          <path d="M16 26 C36 13, 78 13, 106 25 C84 35, 42 35, 16 26 Z" fill="#64748b"/>
          <path d="M54 15 L63 2 L72 16 Z" fill="#475569"/>
          <polygon points="63,2 60,7 66,7" fill="#090d16"/>
          <path d="M20 26 L4 12 L11 26 L5 39 Z" fill="#475569"/>
          <polygon points="4,12 8,16 6,18" fill="#090d16"/>
          <circle cx="96" cy="22" r="2" fill="#090d16"/>
        </svg>
      </div>
      <div class="swim-left" style="top:28%; animation-duration:11s; animation-delay:2s;">
        <svg width="88" height="38" viewBox="0 0 120 50" style="transform:scaleX(-1);">
          <path d="M16 26 C36 13, 78 13, 106 25 C84 35, 42 35, 16 26 Z" fill="#64748b"/>
          <path d="M54 15 L63 2 L72 16 Z" fill="#475569"/>
          <polygon points="63,2 60,7 66,7" fill="#090d16"/>
          <path d="M20 26 L4 12 L11 26 L5 39 Z" fill="#475569"/>
          <circle cx="96" cy="22" r="2" fill="#090d16"/>
        </svg>
      </div>
      <div class="swim-right" style="top:44%; animation-duration:8.5s; animation-delay:4s;">
        <svg width="84" height="36" viewBox="0 0 120 50">
          <path d="M16 26 C36 13, 78 13, 106 25 C84 35, 42 35, 16 26 Z" fill="#73849c"/>
          <path d="M54 15 L63 2 L72 16 Z" fill="#475569"/>
          <polygon points="63,2 60,7 66,7" fill="#090d16"/>
          <path d="M20 26 L4 12 L11 26 L5 39 Z" fill="#475569"/>
          <circle cx="96" cy="22" r="2" fill="#090d16"/>
        </svg>
      </div>
      <div class="swim-right" style="top:60%; animation-duration:13s; animation-delay:1s;">
        <svg width="135" height="42" viewBox="0 0 155 48">
          <path d="M4 24 Q28 19 52 24 C74 14, 114 14, 140 25 C116 35, 76 35, 52 26 Q28 28 4 24 Z" fill="#c2a878"/>
          <circle cx="78" cy="22" r="2" fill="#3b2f1e"/>
          <circle cx="90" cy="20" r="2.2" fill="#3b2f1e"/>
          <circle cx="102" cy="23" r="2" fill="#3b2f1e"/>
          <circle cx="114" cy="21" r="2.2" fill="#3b2f1e"/>
          <circle cx="85" cy="27" r="1.8" fill="#3b2f1e"/>
          <circle cx="98" cy="27" r="2" fill="#3b2f1e"/>
          <path d="M88 16 L96 5 L104 16 Z" fill="#a68a5b"/>
          <circle cx="131" cy="22" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="swim-left" style="top:72%; animation-duration:14.5s; animation-delay:3.5s;">
        <svg width="128" height="40" viewBox="0 0 155 48" style="transform:scaleX(-1);">
          <path d="M4 24 Q28 19 52 24 C74 14, 114 14, 140 25 C116 35, 76 35, 52 26 Q28 28 4 24 Z" fill="#b89d6b"/>
          <circle cx="80" cy="22" r="2" fill="#3b2f1e"/>
          <circle cx="94" cy="21" r="2.2" fill="#3b2f1e"/>
          <circle cx="108" cy="23" r="2" fill="#3b2f1e"/>
          <circle cx="90" cy="27" r="2" fill="#3b2f1e"/>
          <path d="M88 16 L96 5 L104 16 Z" fill="#9c8052"/>
          <circle cx="131" cy="22" r="2" fill="#0f172a"/>
        </svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.15rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את התצוגה עם 5 כרישים!</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">כוונו את המצלמה אל התצוגה עם 5 הכרישים וצלמו תמונה.</p>
        <input type="file" id="s6CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 6)" />
        <button class="btn btn-primary" onclick="document.getElementById('s6CamInput').click()">📷 פתיחת מצלמה וצילום התצוגה</button>
        <div class="photo-preview-wrap" id="s6PhotoWrap">
          <img id="s6PhotoImg" alt="תצוגה עם 5 כרישים" />
          <div class="photo-verified-tag">✅ התמונה אומתה בהצלחה!</div>
        </div>
      </div>
      <div class="input-group">
        <label for="s6JellyfishInput" style="font-size:1.05rem;">שאלת אימות מיקום - הסתכלו סביבכם - מרכז רבייה של איזה בעל חיים נמצא קרוב אליכם?</label>
        <input type="text" id="s6JellyfishInput" placeholder="הקלידו את שם בעל החיים..." />
      </div>
      <button class="btn btn-gold" onclick="submitStation6()">${PINHAS_MINI_ICON} שליחה לפנחס והמשך לתחנה 7 🐠</button>
    `
  },
  7: {
    badge: '📍 תחנה 7: מסתור בשונית',
    title: 'צפו בסרטון לפני משימת הספירה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'iazqz5Bta6A',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'התחלת ספירת דגים (30 שניות) ⏱️',
    sceneClass: 'scene-coral-hide',
    sceneSvg: `
      <div class="light-rays"></div>
      <svg style="position:absolute; bottom:16px; left:50%; transform:translateX(-50%); z-index:3;" width="110" height="82" viewBox="0 0 110 82">
        <path d="M38 82 L38 46 Q20 38 18 22 Q28 18 34 32 L36 12 Q46 8 48 26 L55 8 Q65 8 63 28 L74 14 Q82 18 74 34 Q88 26 92 36 Q84 48 70 52 L70 82 Z" fill="#f43f5e"/>
        <path d="M44 82 L44 50 Q34 42 36 30 Q44 34 48 44 L54 24 Q62 24 60 44 Q70 36 74 44 Q68 54 62 56 L62 82 Z" fill="#fb7185"/>
      </svg>
      <div class="coral-hide-fish" style="top:24%; left:22%; --hx:65px; --hy:45px; animation-delay:0s;">
        <svg width="36" height="22" viewBox="0 0 40 24"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#facc15"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:22%; right:22%; --hx:-65px; --hy:48px; animation-delay:0.8s;">
        <svg width="36" height="22" viewBox="0 0 40 24" style="transform:scaleX(-1);"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#38bdf8"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:46%; left:18%; --hx:75px; --hy:22px; animation-delay:1.6s;">
        <svg width="34" height="20" viewBox="0 0 40 24"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#a855f7"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:48%; right:18%; --hx:-75px; --hy:20px; animation-delay:2.4s;">
        <svg width="34" height="20" viewBox="0 0 40 24" style="transform:scaleX(-1);"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#fb923c"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="coral-hide-fish" style="top:16%; left:46%; --hx:0px; --hy:58px; animation-delay:1.2s;">
        <svg width="32" height="20" viewBox="0 0 40 24"><path d="M8 12 C15 3, 28 3, 35 12 C28 21, 15 21, 8 12 L2 6 L3 18 Z" fill="#4ade80"/><circle cx="30" cy="10" r="1.5" fill="#0f172a"/></svg>
      </div>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="stopwatch-card">
        <div class="pulse-instruction">🐠 חפשו וספרו את הדגים בתצוגה!</div>
        <div class="timer-digits" id="s7TimerDisplay">00:30</div>
        <div class="timer-sub" id="s7TimerSub">השאלה תיפתח למענה מיד בסיום 30 השניות</div>
      </div>
      <div id="s7QuestionWrap" class="locked-question-box">
        <div class="input-group">
          <label for="s7AnswerInput" style="font-size:1.05rem;">כמה דגים מצאתם?</label>
          <input type="text" id="s7AnswerInput" placeholder="המתינו לסיום הסטופר..." disabled />
        </div>
        <button class="btn btn-gold" id="s7SubmitBtn" onclick="submitStation7()" disabled>🔒 המענה ייפתח בסיום הסטופר</button>
      </div>
    `
  },
  8: {
    badge: '📍 תחנה 8: שונית האלמוגים החשוכה',
    title: 'צפו בסרטון לפני המשימה',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'u6GG8VP50qg',
    unlockLabel: '🔒 המשימה נפתחת בסוף הסרטון',
    nextBtnLabel: 'מעבר לצילום ושאלת האלמוגים 📸',
    sceneClass: 'scene-reef-night',
    sceneSvg: `
      <svg style="position:absolute; bottom:18px; left:14%; z-index:2;" width="78" height="60" viewBox="0 0 80 60">
        <path d="M25 60 L25 32 Q10 22 14 10 Q22 14 28 26 L34 8 Q42 6 42 24 L54 12 Q62 18 50 34 L50 60 Z" fill="#fb7185"/>
      </svg>
      <svg style="position:absolute; bottom:18px; right:16%; z-index:2;" width="86" height="64" viewBox="0 0 90 65">
        <path d="M20 65 Q18 35 45 30 Q72 35 70 65 Z" fill="#38bdf8"/>
        <path d="M26 48 Q45 40 64 48 M24 56 Q45 48 66 56" stroke="#0284c7" stroke-width="2.5" fill="none"/>
      </svg>
      <div class="seabed"></div>
    `,
    missionHtml: `
      <div class="camera-box">
        <h3 style="font-size:1.12rem; color:var(--ocean-deep); margin-bottom:6px;">צלמו את אקווריום האלמוגים!</h3>
        <input type="file" id="s8CamInput" accept="image/*" capture="environment" class="hidden" onchange="handleAquariumPhoto(event, 8)" />
        <button class="btn btn-primary" onclick="document.getElementById('s8CamInput').click()">📷 פתיחת מצלמה וצילום האקווריום</button>
        <div class="photo-preview-wrap" id="s8PhotoWrap">
          <img id="s8PhotoImg" alt="אקווריום האלמוגים" />
          <div class="photo-verified-tag">✅ התמונה צולמה בהצלחה!</div>
        </div>
      </div>
      <h3 style="font-size:1.08rem; color:var(--ocean-mid); margin-bottom:10px;">מי מהבאים הוא בעל חיים?</h3>
      <div class="options-list" id="s8Options">
        <button class="option-btn" onclick="selectS8Option(this, false)">חסה</button>
        <button class="option-btn" onclick="selectS8Option(this, false)">מספריים</button>
        <button class="option-btn" onclick="selectS8Option(this, true)">אלמוג</button>
        <button class="option-btn" onclick="selectS8Option(this, false)">משרוקית</button>
      </div>
      <button class="btn btn-gold" onclick="submitStation8()">${PINHAS_MINI_ICON} שליחה לפנחס והמשך לתחנה האחרונה ✅</button>
    `
  },
  9: {
    badge: '📍 תחנה 9: התחנה האחרונה!',
    title: 'צפו בסרטון הסיום של המירוץ',
    desc: 'הפעילו את הסרטון וצפו בו עד סופו.',
    videoId: 'MIkgEBRPDRU',
    unlockLabel: '🔒 הפתעת הסיום נפתחת בסוף הסרטון',
    nextBtnLabel: 'סיום המירוץ והפתעת ה-UV! 🔦🏆',
    sceneClass: 'scene-uv-reef',
    sceneSvg: '',
    missionHtml: ''
  }
};
