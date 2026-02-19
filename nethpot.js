// ========================================
// Nethpot Rankings JavaScript
// ========================================

const tierColors = { "S+": "splus", "S": "s", "A": "a", "B": "b", "C": "c", "D": "d" };

function formatNumber(num) { return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function getPlayerHead(uuid) { return `https://api.mineatar.io/face/${uuid}`; }
function getNethpotPlayers() { return window.db.getPlayers('nethpot') || []; }

function renderRankings(players) {
    const tbody = document.getElementById('rankingsBody');
    if (!tbody) return;
    tbody.innerHTML = players.length === 0 ? '<tr><td colspan="7" style="text-align: center; padding: 40px;">No players found</td></tr>' : '';
    players.forEach(player => {
        const tierClass = tierColors[player.tier] || 'd';
        tbody.innerHTML += `<tr>
            <td><div class="table-rank">${player.rank}</div></td>
            <td><div class="table-player"><div class="table-player-avatar"><img src="${getPlayerHead(player.uuid)}" alt="${player.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'"></div><span class="table-player-name">${player.name}</span></div></td>
            <td><span class="table-tier ${tierClass}">${player.tier} Tier</span></td>
            <td><span class="table-points">${formatNumber(player.points)}</span></td>
            <td><span class="table-wins">${formatNumber(player.wins)}</span></td>
            <td><span class="table-kdr">${player.kdr}</span></td>
            <td><span class="table-winrate">${player.winrate}%</span></td>
        </tr>`;
    });
}

function renderTop3(players) {
    const top3Container = document.querySelector('.top-3');
    if (!top3Container || players.length < 3) return;
    const top3 = players.slice(0, 3);
    let html = '';
    if (top3[1]) html += `<div class="rank-card rank-2"><div class="rank-position">2</div><div class="player-avatar"><img src="${getPlayerHead(top3[1].uuid)}" alt="${top3[1].name}"></div><div class="player-name">${top3[1].name}</div><div class="player-tier">${top3[1].tier} Tier</div><div class="player-points">${formatNumber(top3[1].points)}</div></div>`;
    if (top3[0]) html += `<div class="rank-card rank-1"><div class="crown">👑</div><div class="rank-position">1</div><div class="player-avatar"><img src="${getPlayerHead(top3[0].uuid)}" alt="${top3[0].name}"></div><div class="player-name">${top3[0].name}</div><div class="player-tier">${top3[0].tier} Tier</div><div class="player-points">${formatNumber(top3[0].points)}</div></div>`;
    if (top3[2]) html += `<div class="rank-card rank-3"><div class="rank-position">3</div><div class="player-avatar"><img src="${getPlayerHead(top3[2].uuid)}" alt="${top3[2].name}"></div><div class="player-name">${top3[2].name}</div><div class="player-tier">${top3[2].tier} Tier</div><div class="player-points">${formatNumber(top3[2].points)}</div></div>`;
    top3Container.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => { renderRankings(getNethpotPlayers()); renderTop3(getNethpotPlayers()); document.getElementById('searchInput')?.addEventListener('input', e => renderRankings(getNethpotPlayers().filter(p => p.name.toLowerCase().includes(e.target.value.toLowerCase())))); });
window.addEventListener('rankingsUpdated', () => { renderRankings(getNethpotPlayers()); renderTop3(getNethpotPlayers()); });

