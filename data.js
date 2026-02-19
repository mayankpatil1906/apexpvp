// ========================================
// MC Tiers - Database Management System
// ========================================

// Database configuration
const DB_CONFIG = {
    STORAGE_KEY: 'mctiers_database',
    BACKUP_KEY: 'mctiers_backup',
    VERSION: '1.0'
};

// Default database schema
const defaultDatabase = {
    version: DB_CONFIG.VERSION,
    lastUpdated: new Date().toISOString(),
    players: {
        overall: [
            { id: 1, rank: 1, name: "NotchPlays", uuid: "c07f8e7c9a2d4eb3a1f9c8d7b6e5a4d3", tier: "S+", points: 28420, wins: 412, kdr: 5.2, winrate: 72.5, createdAt: new Date().toISOString() },
            { id: 2, rank: 2, name: "xFirePro", uuid: "7ceafc5a1b614ff693e6b2c5b3e3c8e2", tier: "S", points: 24850, wins: 358, kdr: 4.5, winrate: 65.2, createdAt: new Date().toISOString() },
            { id: 3, rank: 3, name: "DreamHacker", uuid: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6", tier: "S", points: 23190, wins: 334, kdr: 4.2, winrate: 62.8, createdAt: new Date().toISOString() },
            { id: 4, rank: 4, name: "TechnoGamer", uuid: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6", tier: "S", points: 21580, wins: 342, kdr: 4.8, winrate: 68.5, createdAt: new Date().toISOString() },
            { id: 5, rank: 5, name: "SpeedRunner99", uuid: "b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7", tier: "S", points: 19840, wins: 298, kdr: 4.2, winrate: 62.3, createdAt: new Date().toISOString() },
            { id: 6, rank: 6, name: "PvPMaster", uuid: "c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8", tier: "A", points: 18290, wins: 267, kdr: 3.9, winrate: 58.7, createdAt: new Date().toISOString() },
            { id: 7, rank: 7, name: "SkywarsKing", uuid: "d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9", tier: "A", points: 17450, wins: 245, kdr: 3.6, winrate: 55.2, createdAt: new Date().toISOString() },
            { id: 8, rank: 8, name: "BlockBuilder", uuid: "e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0", tier: "A", points: 16820, wins: 228, kdr: 3.4, winrate: 52.8, createdAt: new Date().toISOString() },
            { id: 9, rank: 9, name: "CraftLegend", uuid: "f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1", tier: "A", points: 15980, wins: 212, kdr: 3.1, winrate: 49.5, createdAt: new Date().toISOString() },
            { id: 10, rank: 10, name: "DiamondSword", uuid: "a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2", tier: "B", points: 14560, wins: 189, kdr: 2.8, winrate: 46.2, createdAt: new Date().toISOString() },
            { id: 11, rank: 11, name: "RedstoneKing", uuid: "b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3", tier: "B", points: 13890, wins: 175, kdr: 2.6, winrate: 44.1, createdAt: new Date().toISOString() },
            { id: 12, rank: 12, name: "EnderDragon", uuid: "c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4", tier: "B", points: 12980, wins: 158, kdr: 2.4, winrate: 41.8, createdAt: new Date().toISOString() },
            { id: 13, rank: 13, name: "MinecrafterPro", uuid: "d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5", tier: "B", points: 12150, wins: 142, kdr: 2.2, winrate: 39.5, createdAt: new Date().toISOString() },
            { id: 14, rank: 14, name: "BowMaster", uuid: "e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6", tier: "B", points: 11580, wins: 132, kdr: 2.1, winrate: 37.8, createdAt: new Date().toISOString() },
            { id: 15, rank: 15, name: "HungerGamesPro", uuid: "f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7", tier: "C", points: 10890, wins: 118, kdr: 1.9, winrate: 35.2, createdAt: new Date().toISOString() },
            { id: 16, rank: 16, name: "SpleefKing", uuid: "a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8", tier: "C", points: 9980, wins: 105, kdr: 1.8, winrate: 33.1, createdAt: new Date().toISOString() },
            { id: 17, rank: 17, name: "ParkourMaster", uuid: "b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9", tier: "C", points: 9250, wins: 95, kdr: 1.7, winrate: 31.2, createdAt: new Date().toISOString() },
            { id: 18, rank: 18, name: "TNTBuilder", uuid: "c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0", tier: "C", points: 8720, wins: 88, kdr: 1.6, winrate: 29.5, createdAt: new Date().toISOString() },
            { id: 19, rank: 19, name: "PotionMaster", uuid: "d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1", tier: "C", points: 8140, wins: 79, kdr: 1.5, winrate: 27.8, createdAt: new Date().toISOString() },
            { id: 20, rank: 20, name: "HorseRider", uuid: "e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2", tier: "D", points: 7580, wins: 71, kdr: 1.4, winrate: 25.5, createdAt: new Date().toISOString() }
        ],
        cpvp: [
            { id: 21, rank: 1, name: "NotchPlays", uuid: "c07f8e7c9a2d4eb3a1f9c8d7b6e5a4d3", tier: "S+", points: 28420, wins: 412, kdr: 5.2, winrate: 72.5, createdAt: new Date().toISOString() },
            { id: 22, rank: 2, name: "xFirePro", uuid: "7ceafc5a1b614ff693e6b2c5b3e3c8e2", tier: "S", points: 24850, wins: 358, kdr: 4.5, winrate: 65.2, createdAt: new Date().toISOString() },
            { id: 23, rank: 3, name: "DreamHacker", uuid: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6", tier: "S", points: 23190, wins: 334, kdr: 4.2, winrate: 62.8, createdAt: new Date().toISOString() }
        ],
        uhc: [
            { id: 24, rank: 1, name: "TechnoGamer", uuid: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6", tier: "S", points: 21580, wins: 342, kdr: 4.8, winrate: 68.5, createdAt: new Date().toISOString() },
            { id: 25, rank: 2, name: "SpeedRunner99", uuid: "b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7", tier: "S", points: 19840, wins: 298, kdr: 4.2, winrate: 62.3, createdAt: new Date().toISOString() },
            { id: 26, rank: 3, name: "PvPMaster", uuid: "c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8", tier: "A", points: 18290, wins: 267, kdr: 3.9, winrate: 58.7, createdAt: new Date().toISOString() }
        ],
        pot: [
            { id: 27, rank: 1, name: "SkywarsKing", uuid: "d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9", tier: "A", points: 17450, wins: 245, kdr: 3.6, winrate: 55.2, createdAt: new Date().toISOString() },
            { id: 28, rank: 2, name: "BlockBuilder", uuid: "e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0", tier: "A", points: 16820, wins: 228, kdr: 3.4, winrate: 52.8, createdAt: new Date().toISOString() },
            { id: 29, rank: 3, name: "CraftLegend", uuid: "f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1", tier: "A", points: 15980, wins: 212, kdr: 3.1, winrate: 49.5, createdAt: new Date().toISOString() }
        ],
        nethpot: [
            { id: 30, rank: 1, name: "DiamondSword", uuid: "a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2", tier: "B", points: 14560, wins: 189, kdr: 2.8, winrate: 46.2, createdAt: new Date().toISOString() },
            { id: 31, rank: 2, name: "RedstoneKing", uuid: "b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3", tier: "B", points: 13890, wins: 175, kdr: 2.6, winrate: 44.1, createdAt: new Date().toISOString() },
            { id: 32, rank: 3, name: "EnderDragon", uuid: "c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4", tier: "B", points: 12980, wins: 158, kdr: 2.4, winrate: 41.8, createdAt: new Date().toISOString() }
        ],
        smp: [
            { id: 33, rank: 1, name: "MinecrafterPro", uuid: "d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5", tier: "B", points: 12150, wins: 142, kdr: 2.2, winrate: 39.5, createdAt: new Date().toISOString() },
            { id: 34, rank: 2, name: "BowMaster", uuid: "e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6", tier: "B", points: 11580, wins: 132, kdr: 2.1, winrate: 37.8, createdAt: new Date().toISOString() },
            { id: 35, rank: 3, name: "HungerGamesPro", uuid: "f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7", tier: "C", points: 10890, wins: 118, kdr: 1.9, winrate: 35.2, createdAt: new Date().toISOString() }
        ],
        sword: [
            { id: 36, rank: 1, name: "SpleefKing", uuid: "a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8", tier: "C", points: 9980, wins: 105, kdr: 1.8, winrate: 33.1, createdAt: new Date().toISOString() },
            { id: 37, rank: 2, name: "ParkourMaster", uuid: "b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9", tier: "C", points: 9250, wins: 95, kdr: 1.7, winrate: 31.2, createdAt: new Date().toISOString() },
            { id: 38, rank: 3, name: "TNTBuilder", uuid: "c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0", tier: "C", points: 8720, wins: 88, kdr: 1.6, winrate: 29.5, createdAt: new Date().toISOString() }
        ],
        axe: [
            { id: 39, rank: 1, name: "PotionMaster", uuid: "d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1", tier: "C", points: 8140, wins: 79, kdr: 1.5, winrate: 27.8, createdAt: new Date().toISOString() },
            { id: 40, rank: 2, name: "HorseRider", uuid: "e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2", tier: "D", points: 7580, wins: 71, kdr: 1.4, winrate: 25.5, createdAt: new Date().toISOString() }
        ],
        mace: [
            { id: 41, rank: 1, name: "MinecrafterPro", uuid: "d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5", tier: "B", points: 12150, wins: 142, kdr: 2.2, winrate: 39.5, createdAt: new Date().toISOString() }
        ]
    },
    categories: [
        { id: 'overall', name: 'Overall', playerCount: 20 },
        { id: 'cpvp', name: 'Cpvp', playerCount: 3 },
        { id: 'uhc', name: 'UHC', playerCount: 3 },
        { id: 'pot', name: 'Pot', playerCount: 3 },
        { id: 'nethpot', name: 'Nethpot', playerCount: 3 },
        { id: 'smp', name: 'SMP', playerCount: 3 },
        { id: 'sword', name: 'Sword', playerCount: 3 },
        { id: 'axe', name: 'Axe', playerCount: 2 },
        { id: 'mace', name: 'Mace', playerCount: 1 }
    ],
    settings: {
        siteTitle: "ApexTiers",
        currentSeason: "Season 5",
        maintenanceMode: false
    }
};

// Database class for managing data
class Database {
    constructor() {
        this.data = this.load();
    }

    // Load database from localStorage
    load() {
        try {
            const stored = localStorage.getItem(DB_CONFIG.STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                // Validate data structure
                if (this.validateData(parsed)) {
                    return parsed;
                }
            }
        } catch (e) {
            console.error('Error loading database:', e);
        }
        // Return default database
        return JSON.parse(JSON.stringify(defaultDatabase));
    }

    // Validate database structure
    validateData(data) {
        return data && data.players && data.categories && data.version;
    }

    // Save database to localStorage
    save() {
        try {
            this.data.lastUpdated = new Date().toISOString();
            localStorage.setItem(DB_CONFIG.STORAGE_KEY, JSON.stringify(this.data));
            this.notifyChange();
            return true;
        } catch (e) {
            console.error('Error saving database:', e);
            return false;
        }
    }

    // Notify other tabs of changes
    notifyChange() {
        localStorage.setItem('mctiers_updated', Date.now().toString());
    }

    // Create backup
    createBackup() {
        try {
            localStorage.setItem(DB_CONFIG.BACKUP_KEY, JSON.stringify(this.data));
            return true;
        } catch (e) {
            console.error('Error creating backup:', e);
            return false;
        }
    }

    // Restore from backup
    restoreBackup() {
        try {
            const backup = localStorage.getItem(DB_CONFIG.BACKUP_KEY);
            if (backup) {
                this.data = JSON.parse(backup);
                this.save();
                return true;
            }
            return false;
        } catch (e) {
            console.error('Error restoring backup:', e);
            return false;
        }
    }

    // Reset to default
    reset() {
        this.data = JSON.parse(JSON.stringify(defaultDatabase));
        this.save();
    }

    // Get players for a category
    getPlayers(category = 'overall') {
        return this.data.players[category] || [];
    }

    // Get all players from overall
    getAllPlayers() {
        return this.data.players.overall || [];
    }

    // Get player by ID
    getPlayerById(id) {
        for (const category in this.data.players) {
            const player = this.data.players[category].find(p => p.id === id);
            if (player) return player;
        }
        return null;
    }

    // Get player by name
    getPlayerByName(name) {
        for (const category in this.data.players) {
            const player = this.data.players[category].find(p => p.name.toLowerCase() === name.toLowerCase());
            if (player) return player;
        }
        return null;
    }

    // Add player to category
    addPlayer(category, player) {
        if (!this.data.players[category]) {
            this.data.players[category] = [];
        }

        // Generate ID if not provided
        if (!player.id) {
            player.id = Date.now();
        }

        // Set creation date
        player.createdAt = new Date().toISOString();

        // Add player
        this.data.players[category].push(player);

        // Sort and update ranks
        this.sortPlayers(category);

        // Also add to overall if not already there
        if (category !== 'overall') {
            this.addPlayerToOverall(player);
        }

        this.save();
        return player;
    }

    // Add player to overall
    addPlayerToOverall(player) {
        const existingIndex = this.data.players.overall.findIndex(p => p.name.toLowerCase() === player.name.toLowerCase());
        
        if (existingIndex !== -1) {
            // Update existing
            this.data.players.overall[existingIndex] = { ...this.data.players.overall[existingIndex], ...player };
        } else {
            // Add new
            const newPlayer = { ...player, id: player.id || Date.now(), createdAt: player.createdAt };
            this.data.players.overall.push(newPlayer);
        }

        this.sortPlayers('overall');
    }

    // Update player
    updatePlayer(playerId, updates) {
        for (const category in this.data.players) {
            const index = this.data.players[category].findIndex(p => p.id === playerId);
            if (index !== -1) {
                this.data.players[category][index] = { ...this.data.players[category][index], ...updates };
                this.sortPlayers(category);
                this.save();
                return true;
            }
        }
        return false;
    }

    // Delete player
    deletePlayer(playerId) {
        for (const category in this.data.players) {
            const index = this.data.players[category].findIndex(p => p.id === playerId);
            if (index !== -1) {
                const playerName = this.data.players[category][index].name;
                this.data.players[category].splice(index, 1);
                this.sortPlayers(category);

                // Also remove from overall if this is not overall
                if (category !== 'overall') {
                    const overallIndex = this.data.players.overall.findIndex(p => p.name === playerName);
                    if (overallIndex !== -1) {
                        this.data.players.overall.splice(overallIndex, 1);
                        this.sortPlayers('overall');
                    }
                }

                this.save();
                return true;
            }
        }
        return false;
    }

    // Delete player by name (from all categories)
    deletePlayerByName(playerName) {
        let deleted = false;
        
        for (const category in this.data.players) {
            const index = this.data.players[category].findIndex(p => p.name.toLowerCase() === playerName.toLowerCase());
            if (index !== -1) {
                this.data.players[category].splice(index, 1);
                this.sortPlayers(category);
                deleted = true;
            }
        }

        if (deleted) {
            this.save();
        }
        
        return deleted;
    }

    // Sort players by points and update ranks
    sortPlayers(category) {
        if (this.data.players[category]) {
            this.data.players[category].sort((a, b) => b.points - a.points);
            this.data.players[category].forEach((player, index) => {
                player.rank = index + 1;
            });
        }
    }

    // Clear category rankings
    clearCategory(category) {
        this.data.players[category] = [];
        this.save();
    }

    // Clear all rankings
    clearAll() {
        for (const category in this.data.players) {
            this.data.players[category] = [];
        }
        this.save();
    }

    // Get total player count
    getTotalPlayers() {
        return this.data.players.overall ? this.data.players.overall.length : 0;
    }

    // Get settings
    getSettings() {
        return this.data.settings;
    }

    // Update settings
    updateSettings(settings) {
        this.data.settings = { ...this.data.settings, ...settings };
        this.save();
    }

    // Export database to JSON
    exportJSON() {
        return JSON.stringify(this.data, null, 2);
    }

    // Import database from JSON
    importJSON(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            if (this.validateData(imported)) {
                this.data = imported;
                this.save();
                return true;
            }
        } catch (e) {
            console.error('Error importing JSON:', e);
        }
        return false;
    }

    // Search players
    searchPlayers(query) {
        const results = [];
        const searchTerm = query.toLowerCase();

        for (const category in this.data.players) {
            this.data.players[category].forEach(player => {
                if (player.name.toLowerCase().includes(searchTerm)) {
                    results.push({ ...player, category });
                }
            });
        }

        return results;
    }
}

// Initialize database
const db = new Database();

// Export to global scope
window.Database = Database;
window.db = db;

// Get current category from URL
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
    return db.getPlayers(category);
}

// Export dataStore for backward compatibility
window.dataStore = {
    players: db.data.players,
    categories: db.data.categories,
    getCurrentCategory,
    getPlayersForCategory: (cat) => db.getPlayers(cat),
    getCurrentPlayers,
    addPlayerToCategory: (cat, player) => db.addPlayer(cat, player),
    removePlayerFromCategory: (cat, name) => {
        const player = db.getPlayerByName(name);
        if (player) db.deletePlayer(player.id);
    },
    removePlayerFromAllCategories: (name) => db.deletePlayerByName(name),
    clearCategoryRankings: (cat) => db.clearCategory(cat),
    clearAllRankings: () => db.clearAll(),
    getTotalPlayerCount: () => db.getTotalPlayers(),
    getAllPlayers: () => db.getAllPlayers(),
    db: db
};

// Listen for storage changes (cross-tab sync)
window.addEventListener('storage', (e) => {
    if (e.key === 'mctiers_updated') {
        // Reload database
        db.data = db.load();
        window.dataStore.players = db.data.players;
        window.dispatchEvent(new CustomEvent('rankingsUpdated'));
    }
});

// Check for updates on focus
window.addEventListener('focus', () => {
    const stored = localStorage.getItem(DB_CONFIG.STORAGE_KEY);
    if (stored) {
        const storedData = JSON.parse(stored);
        if (storedData.lastUpdated !== db.data.lastUpdated) {
            db.data = storedData;
            window.dataStore.players = db.data.players;
            window.dispatchEvent(new CustomEvent('rankingsUpdated'));
        }
    }
});

