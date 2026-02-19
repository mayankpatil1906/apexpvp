// ========================================
// MC Tiers - Rankings JavaScript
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

// Get current category
function getCurrentCategory() {
    const path = window.location.pathname;
    const filename = path.split('/').pop().replace('.html', '');
    
    const categoryMap = {
        'index': 'overall',
        'cpvp': 'cpvp',
        'uhc': 'uhc',
        'pot': 'pot',
        'nethpot': 'nethpot',
        'smp': 'smp',
        'sword': 'sword',
        'axe': 'axe',
        'mace': 'mace'
    };
    
    return categoryMap[filename] || 'overall';
}

// Get players for current category
function getCurrentPlayers() {
    const category = getCurrentCategory();
    return window.dataStore.players[category] || [];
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
            <td>
                <div class="table-rank">${player.rank}</div>
            </td>
            <td>
                <div class="table-player">
                    <div class="table-player-avatar">
                        <img src="${getPlayerHead(player.uuid)}" alt="${player.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'">
                    </div>
                    <span class="table-player-name">${player.name}</span>
                </div>
            </td>
            <td>
                <span class="table-tier ${tierClass}">${player.tier} Tier</span>
            </td>
            <td>
                <span class="table-points">${formatNumber(player.points)}</span>
            </td>
            <td>
                <span class="table-wins">${formatNumber(player.wins)}</span>
            </td>
            <td>
                <span class="table-kdr">${player.kdr}</span>
            </td>
            <td>
                <span class="table-winrate">${player.winrate}%</span>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Render top 3 players
function renderTop3(players) {
    const top3Container = document.querySelector('.top-3');
    if (!top3Container) return;
    
    if (players.length === 0) {
        top3Container.innerHTML = '';
        return;
    }
    
    // Get top 3 players
    const top3 = players.slice(0, 3);
    
    // Create top 3 HTML
    let html = '';
    
    // Position 2
    if (top3[1]) {
        const p = top3[1];
        html += `
            <div class="rank-card rank-2">
                <div class="rank-position">2</div>
                <div class="player-avatar">
                    <img src="${getPlayerHead(p.uuid)}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'">
                </div>
                <div class="player-name">${p.name}</div>
                <div class="player-tier">${p.tier} Tier</div>
                <div class="player-points">${formatNumber(p.points)}</div>
            </div>
        `;
    } else {
        html += '<div class="rank-card rank-2"></div>';
    }
    
    // Position 1
    if (top3[0]) {
        const p = top3[0];
        html += `
            <div class="rank-card rank-1">
                <div class="crown">👑</div>
                <div class="rank-position">1</div>
                <div class="player-avatar">
                    <img src="${getPlayerHead(p.uuid)}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'">
                </div>
                <div class="player-name">${p.name}</div>
                <div class="player-tier">${p.tier} Tier</div>
                <div class="player-points">${formatNumber(p.points)}</div>
            </div>
        `;
    } else {
        html += '<div class="rank-card rank-1"></div>';
    }
    
    // Position 3
    if (top3[2]) {
        const p = top3[2];
        html += `
            <div class="rank-card rank-3">
                <div class="rank-position">3</div>
                <div class="player-avatar">
                    <img src="${getPlayerHead(p.uuid)}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'">
                </div>
                <div class="player-name">${p.name}</div>
                <div class="player-tier">${p.tier} Tier</div>
                <div class="player-points">${formatNumber(p.points)}</div>
            </div>
        `;
    } else {
        html += '<div class="rank-card rank-3"></div>';
    }
    
    top3Container.innerHTML = html;
}

// Search functionality
function handleSearch(query) {
    const searchTerm = query.toLowerCase();
    const players = getCurrentPlayers();
    const filtered = players.filter(player => 
        player.name.toLowerCase().includes(searchTerm)
    );
    renderRankings(filtered);
}

// Filter functionality
function handleFilters() {
    const region = document.getElementById('regionFilter')?.value;
    const season = document.getElementById('seasonFilter')?.value;
    const minPoints = parseInt(document.getElementById('minPoints')?.value) || 0;
    
    const players = getCurrentPlayers();
    
    // For demo purposes, we just filter by min points
    let filtered = players.filter(player => player.points >= minPoints);
    renderRankings(filtered);
}

// Pagination
let currentPage = 1;
const itemsPerPage = 10;

function setupPagination() {
    const players = getCurrentPlayers();
    const totalPages = Math.ceil(players.length / itemsPerPage);
    
    const pageNumbers = document.getElementById('pageNumbers');
    if (!pageNumbers) return;
    
    pageNumbers.innerHTML = '';
    
    const maxPages = Math.min(5, totalPages);
    for (let i = 1; i <= maxPages; i++) {
        const btn = document.createElement('button');
        btn.className = `page-num ${i === currentPage ? 'active' : ''}`;
        btn.textContent = i;
        btn.addEventListener('click', () => goToPage(i));
        pageNumbers.appendChild(btn);
    }
    
    // Update prev/next buttons
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
}

function goToPage(page) {
    currentPage = page;
    setupPagination();
}

// Clear rankings for current category
function clearCurrentRankings() {
    const category = getCurrentCategory();
    window.dataStore.clearCategoryRankings(category);
    renderRankings([]);
    renderTop3([]);
}

// Export functions globally
window.renderRankings = renderRankings;
window.getCurrentPlayers = getCurrentPlayers;
window.handleSearch = handleSearch;
window.handleFilters = handleFilters;
window.clearCurrentRankings = clearCurrentRankings;

// Function to refresh all data (call this when data changes)
function refreshData() {
    const players = getCurrentPlayers();
    renderRankings(players);
    renderTop3(players);
    setupPagination();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    const players = getCurrentPlayers();
    renderRankings(players);
    renderTop3(players);
    setupPagination();
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            handleSearch(e.target.value);
        });
    }
    
    // Filters
    const regionFilter = document.getElementById('regionFilter');
    const seasonFilter = document.getElementById('seasonFilter');
    const minPointsFilter = document.getElementById('minPoints');
    
    if (regionFilter) regionFilter.addEventListener('change', handleFilters);
    if (seasonFilter) seasonFilter.addEventListener('change', handleFilters);
    if (minPointsFilter) minPointsFilter.addEventListener('input', handleFilters);
    
    // Pagination buttons
    const prevPage = document.getElementById('prevPage');
    const nextPage = document.getElementById('nextPage');
    
    if (prevPage) {
        prevPage.addEventListener('click', () => {
            const players = getCurrentPlayers();
            const totalPages = Math.ceil(players.length / itemsPerPage);
            if (currentPage > 1) {
                goToPage(currentPage - 1);
            }
        });
    }
    
    if (nextPage) {
        nextPage.addEventListener('click', () => {
            const players = getCurrentPlayers();
            const totalPages = Math.ceil(players.length / itemsPerPage);
            if (currentPage < totalPages) {
                goToPage(currentPage + 1);
            }
        });
    }
    
    // Add hover effects to nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Listen for custom rankingsUpdated event (from data.js)
    window.addEventListener('rankingsUpdated', () => {
        console.log('Rankings updated, refreshing...');
        refreshData();
    });
});

// Smooth scroll for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Console message for developers
console.log('%c🎮 MC Tiers Rankings', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cBuilt with ❤️ using vanilla JavaScript', 'color: #8b5cf6;');

