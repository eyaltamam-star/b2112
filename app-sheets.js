const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzgJ5tqkQ1qPTBJQRpkl6WhotU1QP9d3R1LLU98O2ICY4uLTYBpdKMZNubof-MYhu_wHg/exec';
let liveTeamsData = [];
let sheetPollInterval = null;

async function syncSheet(actionType = 'update') {
  try {
    if (actionType === 'update' && gameState.teamName) {
      const statusText = gameState.step >= 10 ? 'סיים!' : (gameState.step === 0 ? 'מתחיל' : 'תחנה ' + gameState.step);
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'upsert',
          teamName: gameState.teamName,
          step: gameState.step,
          status: statusText,
          updatedAt: Date.now()
        })
      });
    } else if (actionType === 'reset_all') {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'reset_all' })
      });
    }
    setTimeout(fetchSheetLeaderboard, 700);
  } catch (e) {}
}

async function fetchSheetLeaderboard() {
  try {
    const res = await fetch(GOOGLE_SHEET_URL + '?t=' + Date.now());
    const data = await res.json();
    if (Array.isArray(data)) {
      liveTeamsData = data.sort((a, b) => {
        if ((b.step || 0) !== (a.step || 0)) return (b.step || 0) - (a.step || 0);
        return (a.updatedAt || 0) - (b.updatedAt || 0);
      });
      renderLiveBoards();
    }
  } catch (e) {}
}

function renderLiveBoards() {
  const rowsHtml = liveTeamsData.length === 0
    ? '<div style="font-size:0.84rem; color:#64748b; padding:6px;">עדיין אין קבוצות פעילות בטבלה...</div>'
    : liveTeamsData.map((t, idx) => {
        const isMe = gameState.teamName && t.teamName === gameState.teamName;
        const stLabel = (t.step >= 10) ? '🏆 סיים!' : ('תחנה ' + (t.step || 1));
        return `<div class="board-row ${isMe ? 'me' : ''}">
          <span>${idx + 1}. ${t.teamName || 'קבוצה'}</span>
          <span>${stLabel}</span>
        </div>`;
      }).join('');

  const stBoard = document.getElementById('stationBoardRows');
  if (stBoard) stBoard.innerHTML = rowsHtml;

  const finBoard = document.getElementById('finishBoardRows');
  if (finBoard) finBoard.innerHTML = rowsHtml;

  const adminBoard = document.getElementById('adminTeamsList');
  if (adminBoard) {
    adminBoard.innerHTML = liveTeamsData.length === 0
      ? '<div style="font-size:0.84rem; color:#64748b;">אין קבוצות רשומות</div>'
      : liveTeamsData.map((t, idx) => `<div class="board-row">
          <span><strong>${idx + 1}. ${t.teamName}</strong></span>
          <span>${t.step >= 10 ? '🏆 סיים' : 'תחנה ' + t.step}</span>
        </div>`).join('');
  }

  const rankBanner = document.getElementById('finishRankBanner');
  if (rankBanner && gameState.teamName) {
    const myIdx = liveTeamsData.findIndex(t => t.teamName === gameState.teamName);
    if (myIdx !== -1) {
      rankBanner.textContent = '🏅 סיימתם במקום ה-' + (myIdx + 1) + '!';
    } else {
      rankBanner.textContent = '🏅 כל הכבוד על סיום המירוץ!';
    }
  }
}

function startSheetPolling() {
  fetchSheetLeaderboard();
  clearInterval(sheetPollInterval);
  sheetPollInterval = setInterval(fetchSheetLeaderboard, 8000);
}

function askResetConfirm() {
  const modal = document.getElementById('resetConfirmModal');
  if (modal) modal.classList.remove('hidden');
}

function closeResetConfirm() {
  const modal = document.getElementById('resetConfirmModal');
  if (modal) modal.classList.add('hidden');
}

function confirmResetYes() {
  closeResetConfirm();
  resetRace();
}

function adminResetSheetAll() {
  syncSheet('reset_all');
  liveTeamsData = [];
  renderLiveBoards();
}
