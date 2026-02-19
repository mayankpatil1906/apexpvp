// ========================================
// MC Tiers - Admin Panel JavaScript
// ========================================

// Admin credentials (in real app, this should be server-side)
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123',
    secret: 'mctiers2024'
};

// Check if user is logged in
let isLoggedIn = false;

// Current editing player
let currentEditingPlayer = null;

// DOM Elements
const loginModal = document.getElementById('loginModal');
const adminPanel = document.getElementById('adminPanel');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');
const adminNavLinks = document.querySelectorAll('.admin-nav-link');
const adminSections = document.querySelectorAll('.admin-section');
const addPlayerBtn = document.getElementById('addPlayerBtn');
const removeAllPlayersBtn = document.getElementById('removeAllPlayersBtn');
const playerModal = document.getElementById('playerModal');
const playerForm = document.getElementById('playerForm');
const closeModal = document.getElementById('closeModal');
const cancelModal = document.getElementById('cancelModal');
const modalTitle = document.getElementById('modalTitle');

// Login handler
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    const secret = document.getElementById('adminSecret').value;
    
    if (username === ADMIN_CREDENTIALS.username && 
        password === ADMIN_CREDENTIALS.password && 
        secret === ADMIN_CREDENTIALS.secret) {
        
        isLoggedIn = true;
        loginModal.style.display = 'none';
        adminPanel.style.display = 'block';
        document.getElementById('currentUser').textContent = username;
        
        // Clear form
        loginForm.reset();
        loginError.textContent = '';
        
        // Load players table
        loadPlayersTable();
        
        // Update stats
        updateDashboardStats();
        
        console.log('Admin logged in successfully');
    } else {
        loginError.textContent = 'Invalid credentials. Please try again.';
    }
});

// Logout handler
logoutBtn.addEventListener('click', function() {
    isLoggedIn = false;
    adminPanel.style.display = 'none';
    loginModal.style.display = 'flex';
    document.getElementById('adminUsername').value = '';
    document.getElementById('adminPassword').value = '';
    document.getElementById('adminSecret').value = '';
});

// Navigation handler
adminNavLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        adminNavLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Hide all sections
        adminSections.forEach(section => section.classList.remove('active'));
        
        // Show target section
        const targetSection = this.getAttribute('data-section');
        document.getElementById(targetSection).classList.add('active');
        
        // Refresh data when switching sections
        if (targetSection === 'players') {
            loadPlayersTable();
        } else if (targetSection === 'rankings') {
            loadRankingsCards();
        } else if (targetSection === 'dashboard') {
            updateDashboardStats();
        }
    });
});

// Add Player button
addPlayerBtn.addEventListener('click', function() {
    currentEditingPlayer = null;
    modalTitle.textContent = 'Add Player';
    playerForm.reset();
    
    // Clear fields
    document.getElementById('playerName').value = '';
    document.getElementById('playerUuid').value = '';
    document.getElementById('playerTier').value = 'S+';
    document.getElementById('playerPoints').value = '';
    document.getElementById('playerCategory').value = 'overall';
    
    playerModal.style.display = 'flex';
});

// Close modal
closeModal.addEventListener('click', function() {
    playerModal.style.display = 'none';
    currentEditingPlayer = null;
});

cancelModal.addEventListener('click', function() {
    playerModal.style.display = 'none';
    currentEditingPlayer = null;
});

// Close modal on outside click
playerModal.addEventListener('click', function(e) {
    if (e.target === playerModal) {
        playerModal.style.display = 'none';
        currentEditingPlayer = null;
    }
});

// Player form submission
playerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const playerName = document.getElementById('playerName').value;
    const playerUuid = document.getElementById('playerUuid').value;
    const playerTier = document.getElementById('playerTier').value;
    const playerPoints = parseInt(document.getElementById('playerPoints').value) || 0;
    const playerCategory = document.getElementById('playerCategory').value;
    
    // Generate UUID if not provided
    const uuid = playerUuid || generateUUID();
    
    // Calculate wins and KDR based on points
    const wins = Math.floor(playerPoints / 100) || 1;
    const kdr = (Math.random() * 3 + 1).toFixed(1);
    const winrate = (Math.random() * 30 + 40).toFixed(1);
    
    const player = {
        name: playerName,
        uuid: uuid,
        tier: playerTier,
        points: playerPoints,
        wins: wins,
        kdr: parseFloat(kdr),
        winrate: parseFloat(winrate)
    };
    
    if (currentEditingPlayer) {
        // Update existing player - delete first then add
        window.db.deletePlayerByName(currentEditingPlayer.name);
    }
    
    // Add player to database
    window.db.addPlayer(playerCategory, player);
    
    console.log('Player added/updated:', player);
    
    alert(`Player "${playerName}" has been ${currentEditingPlayer ? 'updated' : 'added'} successfully!`);
    
    playerModal.style.display = 'none';
    playerForm.reset();
    currentEditingPlayer = null;
    
    // Refresh the players table
    loadPlayersTable();
    updateDashboardStats();
});

// Load players table
function loadPlayersTable() {
    const tbody = document.getElementById('playersTableBody');
    if (!tbody) return;
    
    const players = window.db.getAllPlayers() || [];
    
    if (players.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">No players found. Add players to get started.</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    
    players.forEach(player => {
        const tierClass = tierColors[player.tier] || 'd';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${player.rank}</td>
            <td>
                <div class="player-cell">
                    <img src="${getPlayerHead(player.uuid)}" alt="${player.name}" class="player-avatar-sm" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%2315171f%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%236b6b7b%22 font-size=%2240%22>?</text></svg>'">
                    <span>${player.name}</span>
                </div>
            </td>
            <td><span class="tier-badge tier-${tierClass}">${player.tier}</span></td>
            <td>${formatNumber(player.points)}</td>
            <td>Overall</td>
            <td>
                <button class="btn-action btn-edit" data-id="${player.id}" data-name="${player.name}" data-uuid="${player.uuid}" data-tier="${player.tier}" data-points="${player.points}">✏️</button>
                <button class="btn-action btn-delete" data-id="${player.id}" data-name="${player.name}">🗑️</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Re-attach event listeners
    attachTableEventListeners();
}

// Attach event listeners to table buttons
function attachTableEventListeners() {
    // Delete player handler
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = function() {
            const playerId = parseInt(this.getAttribute('data-id'));
            const playerName = this.getAttribute('data-name');
            
            if (confirm(`Are you sure you want to delete player "${playerName}"?`)) {
                // Delete from database
                window.db.deletePlayer(playerId);
                
                console.log('Player deleted:', playerName);
                alert('Player has been deleted successfully!');
                
                loadPlayersTable();
                updateDashboardStats();
            }
        };
    });
    
    // Edit player handler
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.onclick = function() {
            currentEditingPlayer = {
                id: parseInt(this.getAttribute('data-id')),
                name: this.getAttribute('data-name'),
                uuid: this.getAttribute('data-uuid'),
                tier: this.getAttribute('data-tier'),
                points: parseInt(this.getAttribute('data-points'))
            };
            
            modalTitle.textContent = 'Edit Player';
            
            document.getElementById('playerName').value = currentEditingPlayer.name;
            document.getElementById('playerUuid').value = currentEditingPlayer.uuid;
            document.getElementById('playerTier').value = currentEditingPlayer.tier;
            document.getElementById('playerPoints').value = currentEditingPlayer.points;
            document.getElementById('playerCategory').value = 'overall';
            
            playerModal.style.display = 'flex';
        };
    });
}

// Load rankings cards
function loadRankingsCards() {
    const container = document.querySelector('.category-cards');
    if (!container) return;
    
    const categoriesList = window.db.data.categories;
    
    container.innerHTML = '';
    
    categoriesList.forEach(cat => {
        const playerCount = window.db.getPlayers(cat.id).length;
        
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <h3>${cat.name}</h3>
            <p>${playerCount} players</p>
            <button class="btn btn-outline btn-sm" data-category="${cat.id}">Reset</button>
        `;
        
        container.appendChild(card);
    });
    
    // Attach reset handlers
    document.querySelectorAll('.category-card .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const categoryName = this.closest('.category-card').querySelector('h3').textContent;
            const categoryId = this.getAttribute('data-category');
            
            if (confirm(`Are you sure you want to reset ${categoryName} rankings? This will remove all players from this category.`)) {
                window.db.clearCategory(categoryId);
                
                console.log(`Resetting ${categoryName} rankings`);
                alert(`${categoryName} rankings have been reset successfully!`);
                
                loadRankingsCards();
                loadPlayersTable();
                updateDashboardStats();
            }
        });
    });
}

// Update dashboard stats
function updateDashboardStats() {
    const totalPlayers = window.db.getTotalPlayers();
    const totalMatches = totalPlayers * 15; // Estimated
    
    // Update stats in dashboard
    const statValues = document.querySelectorAll('.stat-value');
    if (statValues[0]) statValues[0].textContent = totalPlayers.toLocaleString();
    if (statValues[1]) statValues[1].textContent = window.db.data.categories.length;
    if (statValues[2]) statValues[2].textContent = totalMatches.toLocaleString();
    if (statValues[3]) statValues[3].textContent = window.db.data.settings.currentSeason;
}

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

// Generate random UUID
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Reset rankings handler (for legacy support)
document.querySelectorAll('.category-card .btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const categoryName = this.closest('.category-card').querySelector('h3').textContent;
        if (confirm(`Are you sure you want to reset ${categoryName} rankings?`)) {
            console.log(`Resetting ${categoryName} rankings`);
            alert(`${categoryName} rankings have been reset successfully!`);
        }
    });
});

// Save settings handler
document.querySelector('.settings-actions .btn-primary')?.addEventListener('click', function() {
    // Get settings values
    const siteTitle = document.querySelector('.setting-item:nth-child(1) .setting-input')?.value || 'ApexTiers';
    const season = document.querySelector('.setting-item:nth-child(2) .setting-select')?.value || 'Season 5';
    
    window.db.updateSettings({
        siteTitle: siteTitle,
        currentSeason: season
    });
    
    alert('Settings have been saved successfully!');
});

// Cancel settings handler
document.querySelector('.settings-actions .btn-outline')?.addEventListener('click', function() {
    alert('Settings have been discarded!');
});

// Remove All Players handler
removeAllPlayersBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to remove ALL players? This action cannot be undone and will clear all rankings across all categories.')) {
        // Create backup first
        window.db.createBackup();
        
        // Clear all rankings
        window.db.clearAll();
        
        console.log('All players have been removed');
        alert('All players have been removed successfully! (A backup has been created)');
        
        // Refresh the admin panel
        loadPlayersTable();
        loadRankingsCards();
        updateDashboardStats();
    }
});

// Check for saved login session (demo only)
window.addEventListener('load', function() {
    console.log('Admin panel loaded');
});

// Handle search in admin panel
document.getElementById('playerSearch')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#playersTableBody tr');
    
    rows.forEach(row => {
        const playerName = row.querySelector('.player-cell span')?.textContent.toLowerCase() || '';
        row.style.display = playerName.includes(searchTerm) ? '' : 'none';
    });
});

// Handle tier filter in admin panel
document.getElementById('tierFilter')?.addEventListener('change', function(e) {
    const tier = e.target.value;
    const rows = document.querySelectorAll('#playersTableBody tr');
    
    rows.forEach(row => {
        const tierBadge = row.querySelector('.tier-badge');
        if (!tier) {
            row.style.display = '';
        } else if (tierBadge?.textContent.includes(tier)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});

// Listen for rankings updates from other tabs
window.addEventListener('rankingsUpdated', () => {
    if (isLoggedIn) {
        loadPlayersTable();
        loadRankingsCards();
        updateDashboardStats();
    }
});

