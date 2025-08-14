// ===== GAMIFICATION SYSTEM =====

// XP and Level System
const LEVEL_THRESHOLDS = {
    1: { name: "Principiante", xp: 0, icon: "🌱" },
    2: { name: "Turista", xp: 200, icon: "🎒" },
    3: { name: "Viaggiatore", xp: 500, icon: "✈️" },
    4: { name: "Esperto", xp: 1000, icon: "🏆" },
    5: { name: "Maestro", xp: 1500, icon: "👑" }
};

// Badge System
const BADGES = {
    firstLesson: {
        id: "firstLesson",
        name: "Primi Passi",
        description: "Completa la tua prima lezione",
        icon: "👶",
        condition: (stats) => stats.completedLessons >= 1
    },
    perfectQuiz: {
        id: "perfectQuiz",
        name: "Perfezionista",
        description: "Ottieni 100% in un quiz",
        icon: "💯",
        condition: (stats) => stats.perfectQuizzes >= 1
    },
    weekStreak: {
        id: "weekStreak",
        name: "Settimana di Fuoco",
        description: "Studia per 7 giorni consecutivi",
        icon: "🔥",
        condition: (stats) => stats.currentStreak >= 7
    },
    halfwayThere: {
        id: "halfwayThere",
        name: "A Metà Strada",
        description: "Completa 5 lezioni",
        icon: "🎯",
        condition: (stats) => stats.completedLessons >= 5
    },
    allLessons: {
        id: "allLessons",
        name: "Completista",
        description: "Completa tutte le 10 lezioni",
        icon: "🏅",
        condition: (stats) => stats.completedLessons >= 10
    },
    speedLearner: {
        id: "speedLearner",
        name: "Velocista",
        description: "Completa una lezione in meno di 10 minuti",
        icon: "⚡",
        condition: (stats) => stats.fastestLesson <= 10
    },
    wordMaster: {
        id: "wordMaster",
        name: "Maestro delle Parole",
        description: "Impara 50 parole spagnole",
        icon: "📚",
        condition: (stats) => stats.wordsLearned >= 50
    },
    dedicated: {
        id: "dedicated",
        name: "Dedicato",
        description: "Studia per più di 2 ore totali",
        icon: "⏰",
        condition: (stats) => stats.totalStudyTime >= 120
    }
};

// ===== GAMIFICATION FUNCTIONS =====

function getUserStats() {
    const defaultStats = {
        totalXP: 0,
        currentLevel: 1,
        currentStreak: 0,
        longestStreak: 0,
        completedLessons: 0,
        perfectQuizzes: 0,
        totalStudyTime: 0,
        wordsLearned: 0,
        fastestLesson: Infinity,
        lastStudyDate: null,
        earnedBadges: []
    };
    
    return JSON.parse(localStorage.getItem('userStats') || JSON.stringify(defaultStats));
}

function saveUserStats(stats) {
    localStorage.setItem('userStats', JSON.stringify(stats));
}

function addXP(amount) {
    const stats = getUserStats();
    stats.totalXP += amount;
    
    // Check for level up
    const newLevel = calculateLevel(stats.totalXP);
    if (newLevel > stats.currentLevel) {
        stats.currentLevel = newLevel;
        showLevelUpNotification(newLevel);
    }
    
    saveUserStats(stats);
    updateUI();
    return stats;
}

function calculateLevel(totalXP) {
    let level = 1;
    for (let i = 2; i <= 5; i++) {
        if (totalXP >= LEVEL_THRESHOLDS[i].xp) {
            level = i;
        } else {
            break;
        }
    }
    return level;
}

function getLevelInfo(level) {
    return LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[1];
}

function getNextLevelInfo(currentLevel) {
    return LEVEL_THRESHOLDS[currentLevel + 1] || null;
}

function updateStreak() {
    const stats = getUserStats();
    const today = new Date().toDateString();
    const lastStudyDate = stats.lastStudyDate;
    
    if (lastStudyDate === today) {
        // Already studied today
        return stats;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toDateString();
    
    if (lastStudyDate === yesterdayString) {
        // Continuing streak
        stats.currentStreak += 1;
    } else if (lastStudyDate !== today) {
        // Streak broken or first time
        stats.currentStreak = 1;
    }
    
    stats.longestStreak = Math.max(stats.longestStreak, stats.currentStreak);
    stats.lastStudyDate = today;
    
    saveUserStats(stats);
    return stats;
}

function completeLesson(lessonId, quizScore, timeSpent) {
    const stats = getUserStats();
    
    // Update basic stats
    const lessonProgress = getLessonProgress(lessonId);
    if (!lessonProgress.completed) {
        stats.completedLessons += 1;
        
        // Add words learned
        const lesson = getLessonById(lessonId);
        if (lesson) {
            stats.wordsLearned += lesson.vocabulary.length;
        }
    }
    
    // Update time stats
    stats.totalStudyTime += timeSpent;
    stats.fastestLesson = Math.min(stats.fastestLesson, timeSpent);
    
    // Update quiz stats
    if (quizScore === 100) {
        stats.perfectQuizzes += 1;
    }
    
    // Update streak
    updateStreak();
    
    // Add XP
    const lesson = getLessonById(lessonId);
    if (lesson) {
        addXP(lesson.xp);
    }
    
    // Check for new badges
    checkAndAwardBadges();
    
    saveUserStats(stats);
    updateUI();
    
    return stats;
}

function checkAndAwardBadges() {
    const stats = getUserStats();
    const newBadges = [];
    
    Object.values(BADGES).forEach(badge => {
        if (!stats.earnedBadges.includes(badge.id) && badge.condition(stats)) {
            stats.earnedBadges.push(badge.id);
            newBadges.push(badge);
        }
    });
    
    // Show notifications for new badges
    newBadges.forEach(badge => {
        showBadgeNotification(badge);
    });
    
    saveUserStats(stats);
    return newBadges;
}

function showBadgeNotification(badge) {
    const toast = document.getElementById('achievement-toast');
    const title = document.getElementById('achievement-title');
    const description = document.getElementById('achievement-description');
    const icon = document.querySelector('.achievement-icon');
    
    if (toast && title && description && icon) {
        icon.textContent = badge.icon;
        title.textContent = `Nuovo Badge: ${badge.name}!`;
        description.textContent = badge.description;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
}

function showLevelUpNotification(newLevel) {
    const levelInfo = getLevelInfo(newLevel);
    const toast = document.getElementById('achievement-toast');
    const title = document.getElementById('achievement-title');
    const description = document.getElementById('achievement-description');
    const icon = document.querySelector('.achievement-icon');
    
    if (toast && title && description && icon) {
        icon.textContent = levelInfo.icon;
        title.textContent = `Livello ${newLevel}!`;
        description.textContent = `Sei diventato ${levelInfo.name}!`;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
}

function updateUI() {
    const stats = getUserStats();
    
    // Update header stats
    updateElement('streak-count', stats.currentStreak);
    updateElement('xp-count', stats.totalXP);
    updateElement('user-level', getLevelInfo(stats.currentLevel).name);
    
    // Update home screen stats
    updateElement('home-streak', stats.currentStreak);
    updateElement('home-badges', stats.earnedBadges.length);
    updateElement('home-xp', stats.totalXP);
    
    // Update progress screen
    updateElement('progress-level', getLevelInfo(stats.currentLevel).name);
    updateElement('completed-lessons', `${stats.completedLessons} / 10`);
    updateElement('total-study-time', `${stats.totalStudyTime} min`);
    updateElement('quiz-accuracy', `${getAverageQuizAccuracy()}%`);
    updateElement('words-learned', stats.wordsLearned);
    
    // Update progress bars
    updateProgressBars(stats);
    
    // Update badges display
    updateBadgesDisplay(stats);
    
    // Update calendar
    updateStudyCalendar(stats);
    
    // Update overall progress
    updateOverallProgress(stats);
}

function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function updateProgressBars(stats) {
    const currentLevel = stats.currentLevel;
    const nextLevel = getNextLevelInfo(currentLevel);
    
    if (nextLevel) {
        const currentLevelXP = getLevelInfo(currentLevel).xp;
        const nextLevelXP = nextLevel.xp;
        const progressXP = stats.totalXP - currentLevelXP;
        const neededXP = nextLevelXP - currentLevelXP;
        const percentage = (progressXP / neededXP) * 100;
        
        const progressBar = document.getElementById('level-progress-bar');
        const progressText = document.getElementById('level-progress-text');
        
        if (progressBar) {
            progressBar.style.width = `${Math.min(percentage, 100)}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${progressXP} / ${neededXP} XP`;
        }
    } else {
        // Max level reached
        const progressBar = document.getElementById('level-progress-bar');
        const progressText = document.getElementById('level-progress-text');
        
        if (progressBar) {
            progressBar.style.width = '100%';
        }
        
        if (progressText) {
            progressText.textContent = 'Livello Massimo!';
        }
    }
}

function updateBadgesDisplay(stats) {
    const badgesContainer = document.getElementById('badges-container');
    if (!badgesContainer) return;
    
    badgesContainer.innerHTML = '';
    
    Object.values(BADGES).forEach(badge => {
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge-item ${stats.earnedBadges.includes(badge.id) ? 'earned' : 'locked'}`;
        
        badgeElement.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
        `;
        
        badgeElement.title = badge.description;
        badgesContainer.appendChild(badgeElement);
    });
}

function updateStudyCalendar(stats) {
    const calendarContainer = document.getElementById('study-calendar');
    if (!calendarContainer) return;
    
    calendarContainer.innerHTML = '';
    
    // Get last 14 days
    const today = new Date();
    const studyDates = getStudyDates();
    
    for (let i = 13; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateString = date.toDateString();
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = date.getDate();
        
        if (dateString === today.toDateString()) {
            dayElement.classList.add('today');
        } else if (studyDates.includes(dateString)) {
            dayElement.classList.add('completed');
        } else if (date < today) {
            // Past day without study
            dayElement.classList.add('missed');
        } else {
            dayElement.classList.add('future');
        }
        
        calendarContainer.appendChild(dayElement);
    }
}

function getStudyDates() {
    const progress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    const dates = new Set();
    
    Object.values(progress).forEach(p => {
        if (p.completedDate) {
            dates.add(new Date(p.completedDate).toDateString());
        }
    });
    
    return Array.from(dates);
}

function updateOverallProgress(stats) {
    const progressBar = document.getElementById('overall-progress');
    if (progressBar) {
        const percentage = (stats.completedLessons / 10) * 100;
        progressBar.style.width = `${percentage}%`;
    }
}

function getCurrentDay() {
    const stats = getUserStats();
    return Math.min(stats.completedLessons + 1, 10);
}

function resetProgress() {
    if (confirm('Sei sicura di voler resettare tutti i progressi? Questa azione non può essere annullata.')) {
        localStorage.removeItem('userStats');
        localStorage.removeItem('lessonProgress');
        updateUI();
        location.reload();
    }
}

// ===== INITIALIZATION =====
function initializeGamification() {
    // Ensure user stats exist
    const stats = getUserStats();
    saveUserStats(stats);
    
    // Update UI
    updateUI();
    
    // Set up current day
    const currentDay = getCurrentDay();
    updateElement('current-day', currentDay);
    
    // Update today's lesson preview
    updateTodayLessonPreview(currentDay);
}

function updateTodayLessonPreview(day) {
    const lesson = getLessonById(day);
    if (!lesson) return;
    
    const lessonPreview = document.getElementById('today-lesson');
    if (lessonPreview) {
        const iconElement = lessonPreview.querySelector('.lesson-icon');
        const titleElement = lessonPreview.querySelector('h4');
        const descriptionElement = lessonPreview.querySelector('p');
        
        if (iconElement) iconElement.textContent = lesson.icon;
        if (titleElement) titleElement.textContent = lesson.title;
        if (descriptionElement) descriptionElement.textContent = lesson.description;
    }
}

// Export functions for global use
window.gamification = {
    getUserStats,
    addXP,
    completeLesson,
    updateStreak,
    checkAndAwardBadges,
    updateUI,
    getCurrentDay,
    resetProgress,
    initializeGamification
};
