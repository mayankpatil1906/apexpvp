// ========================================
// Overall Rankings JavaScript
// ========================================

// Tier colors mapping
const tierColors = {
    "S+": "splus",
    "S": "s",
    "A": "a",
    "B": "b",
    "C": "c",
    "D": "d"
};

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Get player head URL
function getPlayerHead(uuid) {
    return `https://api.mineatar.io/face/${uuid}`;
}

// Get Overall players from database
function getOverallPlayers() {
    return window.db.getPlayers('overall') || [];
}

// Render rankings table
function renderRankings(players) {
    const tbody = document.getElementById('rankingsBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (players.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 40px;">No players found</td></tr>';
        return;
    }
    
    players.forEach(player => {
        const tierClass = tierColors[player.tier] || 'd';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><div class="table-rank">${player.rank}</div></td>
            <td>
                <div class="table-player">
                    <div class="table-player-avatar">
                        <img src="${getPlayerHead(player.uuid)}" alt="${player.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'">
                    </div>
                    <span class="table-player-name">${player.name}</span>
                </div>
            </td>
            <td><span class="table-tier ${tierClass}">${player.tier} Tier</span></td>
            <td><span class="table-points">${formatNumber(player.points)}</span></td>
            <td><span class="table-wins">${formatNumber(player.wins)}</span></td>
            <td><span class="table-kdr">${player.kdr}</span></td>
            <td><span class="table-winrate">${player.winrate}%</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Render top 3 players
function renderTop3(players) {
    const top3Container = document.getElementById('top3Container');
    if (!top3Container) return;
    
    if (players.length === 0) {
        top3Container.innerHTML = '';
        return;
    }
    
    // Get up to 3 players
    const top3 = players.slice(0, 3);
    let html = '';
    
    // Position 2 (if exists)
    if (top3[1]) {
        const p = top3[1];
        html += `<div class="rank-card rank-2">
            <div class="rank-position">2</div>
            <div class="player-avatar"><img src="${getPlayerHead(p.uuid)}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'"></div>
            <div class="player-name">${p.name}</div>
            <div class="player-tier">${p.tier} Tier</div>
            <div class="player-points">${formatNumber(p.points)}</div>
        </div>`;
    }
    
    // Position 1 (if exists)
    if (top3[0]) {
        const p = top3[0];
        html += `<div class="rank-card rank-1">
            <div class="crown">👑</div>
            <div class="rank-position">1</div>
            <div class="player-avatar"><img src="${getPlayerHead(p.uuid)}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'"></div>
            <div class="player-name">${p.name}</div>
            <div class="player-tier">${p.tier} Tier</div>
            <div class="player-points">${formatNumber(p.points)}</div>
        </div>`;
    }
    
    // Position 3 (if exists)
    if (top3[2]) {
        const p = top3[2];
        html += `<div class="rank-card rank-3">
            <div class="rank-position">3</div>
            <div class="player-avatar"><img src="${getPlayerHead(p.uuid)}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'"></div>
            <div class="player-name">${p.name}</div>
            <div class="player-tier">${p.tier} Tier</div>
            <div class="player-points">${formatNumber(p.points)}</div>
        </div>`;
    }
    
    top3Container.innerHTML = html;
}

// Search functionality
function handleSearch(query) {
    const searchTerm = query.toLowerCase();
    const players = getOverallPlayers();
    const filtered = players.filter(player => player.name.toLowerCase().includes(searchTerm));
    renderRankings(filtered);
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    const players = getOverallPlayers();
    renderRankings(players);
    renderTop3(players);
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
    }
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const indexLink = document.querySelector('a[href="index.html"]');
    if (indexLink) indexLink.classList.add('active');
});

// Listen for database updates
window.addEventListener('rankingsUpdated', () => {
    const players = getOverallPlayers();
    renderRankings(players);
    renderTop3(players);
});

