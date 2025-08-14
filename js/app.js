// ===== MAIN APP CONTROLLER =====

class SpanishLearningApp {
    constructor() {
        this.currentScreen = 'home';
        this.currentLesson = null;
        this.lessonStartTime = null;
        this.speechSynthesis = window.speechSynthesis;
        this.spanishVoice = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeSpeech();
        this.showLoadingScreen();
        
        // Initialize after a short delay to show loading animation
        setTimeout(() => {
            this.initializeApp();
        }, 2000);
    }
    
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        
        if (loadingScreen && app) {
            loadingScreen.style.display = 'flex';
            app.style.display = 'none';
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        
        if (loadingScreen && app) {
            loadingScreen.style.display = 'none';
            app.style.display = 'block';
        }
    }
    
    initializeApp() {
        // Initialize gamification system
        if (window.gamification) {
            window.gamification.initializeGamification();
        }
        
        // Load lessons
        this.loadLessonsGrid();
        
        // Hide loading screen
        this.hideLoadingScreen();
        
        // Show home screen
        this.showScreen('home');
    }
    
    setupEventListeners() {
        // Navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-btn')) {
                const screen = e.target.dataset.screen;
                this.showScreen(screen);
            }
            
            if (e.target.matches('#start-today-lesson')) {
                const currentDay = window.gamification ? window.gamification.getCurrentDay() : 1;
                this.startLesson(currentDay);
            }
            
            if (e.target.matches('.lesson-card')) {
                const lessonId = parseInt(e.target.dataset.lessonId);
                if (this.canAccessLesson(lessonId)) {
                    this.startLesson(lessonId);
                }
            }
            
            if (e.target.matches('.play-audio')) {
                const text = e.target.dataset.text;
                this.speakSpanish(text);
            }
            
            if (e.target.matches('.close-modal')) {
                this.closeModal();
            }
        });
        
        // Modal background click
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal')) {
                this.closeModal();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }
    
    initializeSpeech() {
        if (this.speechSynthesis) {
            // Wait for voices to load
            const setVoice = () => {
                const voices = this.speechSynthesis.getVoices();
                this.spanishVoice = voices.find(voice => 
                    voice.lang.startsWith('es') || 
                    voice.name.toLowerCase().includes('spanish')
                ) || voices[0];
            };
            
            if (this.speechSynthesis.getVoices().length > 0) {
                setVoice();
            } else {
                this.speechSynthesis.addEventListener('voiceschanged', setVoice);
            }
        }
    }
    
    speakSpanish(text) {
        if (this.speechSynthesis && this.spanishVoice) {
            // Cancel any ongoing speech
            this.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.voice = this.spanishVoice;
            utterance.rate = 0.8;
            utterance.pitch = 1;
            
            this.speechSynthesis.speak(utterance);
        }
    }
    
    showScreen(screenName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeNavBtn = document.querySelector(`[data-screen="${screenName}"]`);
        if (activeNavBtn) {
            activeNavBtn.classList.add('active');
        }
        
        // Update screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
        
        this.currentScreen = screenName;
        
        // Update content based on screen
        if (screenName === 'lessons') {
            this.loadLessonsGrid();
        } else if (screenName === 'progress') {
            if (window.gamification) {
                window.gamification.updateUI();
            }
        }
    }
    
    loadLessonsGrid() {
        const lessonsContainer = document.getElementById('lessons-list');
        if (!lessonsContainer) return;
        
        lessonsContainer.innerHTML = '';
        
        const lessons = getAllLessons();
        const stats = window.gamification ? window.gamification.getUserStats() : { completedLessons: 0 };
        
        lessons.forEach(lesson => {
            const progress = getLessonProgress(lesson.id);
            const isCompleted = progress.completed;
            const isCurrent = lesson.id === stats.completedLessons + 1;
            const isLocked = lesson.id > stats.completedLessons + 1;
            
            const lessonCard = document.createElement('div');
            lessonCard.className = `lesson-card ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isLocked ? 'locked' : ''}`;
            lessonCard.dataset.lessonId = lesson.id;
            
            let statusIcon = '🔒';
            if (isCompleted) statusIcon = '✅';
            else if (isCurrent) statusIcon = '▶️';
            
            lessonCard.innerHTML = `
                <div class="lesson-header">
                    <div class="lesson-number">${lesson.id}</div>
                    <div class="lesson-title">
                        <h3>${lesson.title}</h3>
                        <p>${lesson.description}</p>
                    </div>
                    <div class="lesson-status">${statusIcon}</div>
                </div>
                <div class="lesson-progress">
                    <div class="lesson-progress-bar">
                        <div class="lesson-progress-fill" style="width: ${isCompleted ? 100 : 0}%"></div>
                    </div>
                    <div class="lesson-progress-text">
                        ${isCompleted ? 'Completata' : isLocked ? 'Bloccata' : 'Disponibile'}
                    </div>
                </div>
            `;
            
            lessonsContainer.appendChild(lessonCard);
        });
    }
    
    canAccessLesson(lessonId) {
        const stats = window.gamification ? window.gamification.getUserStats() : { completedLessons: 0 };
        return lessonId <= stats.completedLessons + 1;
    }
    
    startLesson(lessonId) {
        if (!this.canAccessLesson(lessonId)) {
            alert('Devi completare le lezioni precedenti prima di accedere a questa!');
            return;
        }
        
        const lesson = getLessonById(lessonId);
        if (!lesson) return;
        
        this.currentLesson = lesson;
        this.lessonStartTime = Date.now();
        this.showLessonModal(lesson);
    }
    
    showLessonModal(lesson) {
        const modal = document.getElementById('lesson-modal');
        const title = document.getElementById('lesson-modal-title');
        const body = document.getElementById('lesson-modal-body');
        
        if (!modal || !title || !body) return;
        
        title.textContent = `${lesson.icon} ${lesson.title}`;
        body.innerHTML = this.generateLessonContent(lesson);
        
        modal.classList.add('active');
        
        // Setup lesson event listeners
        this.setupLessonEventListeners();
    }
    
    generateLessonContent(lesson) {
        return `
            <div class="lesson-content">
                <!-- Introduction -->
                <div class="lesson-section active" data-section="intro">
                    <h3>📚 Introduzione</h3>
                    <p>Benvenuta nella lezione "${lesson.title}"!</p>
                    <p>${lesson.description}</p>
                    <div class="lesson-stats">
                        <span><i class="fas fa-clock"></i> ${lesson.duration}</span>
                        <span><i class="fas fa-star"></i> +${lesson.xp} XP</span>
                    </div>
                    <button class="lesson-nav-btn" data-action="next">
                        Inizia <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
                
                <!-- Vocabulary -->
                <div class="lesson-section" data-section="vocabulary">
                    <h3>📖 Vocabolario</h3>
                    <p>Impara queste parole essenziali:</p>
                    <div class="vocabulary-grid">
                        ${lesson.vocabulary.map(word => `
                            <div class="vocabulary-card">
                                <div class="spanish-word">${word.spanish}</div>
                                <div class="italian-word">${word.italian}</div>
                                <div class="pronunciation">[${word.pronunciation}]</div>
                                <button class="play-audio" data-text="${word.spanish}">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                    <div class="lesson-nav">
                        <button class="lesson-nav-btn secondary" data-action="prev">
                            <i class="fas fa-arrow-left"></i> Indietro
                        </button>
                        <button class="lesson-nav-btn" data-action="next">
                            Continua <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
                
                <!-- Phrases -->
                <div class="lesson-section" data-section="phrases">
                    <h3>💬 Frasi Utili</h3>
                    <p>Pratica queste frasi in contesto:</p>
                    <div class="phrases-list">
                        ${lesson.phrases.map(phrase => `
                            <div class="phrase-card">
                                <div class="phrase-context">${phrase.context}</div>
                                <div class="phrase-spanish">${phrase.spanish}</div>
                                <div class="phrase-italian">${phrase.italian}</div>
                                <button class="play-audio" data-text="${phrase.spanish}">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                    <div class="lesson-nav">
                        <button class="lesson-nav-btn secondary" data-action="prev">
                            <i class="fas fa-arrow-left"></i> Indietro
                        </button>
                        <button class="lesson-nav-btn" data-action="next">
                            Quiz Finale <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
                
                <!-- Quiz -->
                <div class="lesson-section" data-section="quiz">
                    <h3>🎯 Quiz Finale</h3>
                    <p>Metti alla prova quello che hai imparato!</p>
                    <div class="quiz-container">
                        <div class="quiz-progress">
                            <span class="quiz-current">1</span> / <span class="quiz-total">${lesson.quiz.length}</span>
                        </div>
                        <div class="quiz-question-container">
                            <!-- Quiz questions will be loaded here -->
                        </div>
                    </div>
                </div>
                
                <!-- Results -->
                <div class="lesson-section" data-section="results">
                    <h3>🎉 Risultati</h3>
                    <div class="results-container">
                        <!-- Results will be shown here -->
                    </div>
                </div>
            </div>
        `;
    }
    
    setupLessonEventListeners() {
        const modal = document.getElementById('lesson-modal');
        if (!modal) return;
        
        modal.addEventListener('click', (e) => {
            if (e.target.matches('.lesson-nav-btn')) {
                const action = e.target.dataset.action;
                this.handleLessonNavigation(action);
            }
            
            if (e.target.matches('.quiz-option')) {
                this.handleQuizAnswer(e.target);
            }
        });
    }
    
    handleLessonNavigation(action) {
        const sections = document.querySelectorAll('.lesson-section');
        const currentSection = document.querySelector('.lesson-section.active');
        const currentIndex = Array.from(sections).indexOf(currentSection);
        
        let nextIndex;
        if (action === 'next') {
            nextIndex = currentIndex + 1;
        } else if (action === 'prev') {
            nextIndex = currentIndex - 1;
        }
        
        if (nextIndex >= 0 && nextIndex < sections.length) {
            currentSection.classList.remove('active');
            sections[nextIndex].classList.add('active');
            
            // Special handling for quiz section
            if (sections[nextIndex].dataset.section === 'quiz') {
                this.startQuiz();
            }
        }
    }
    
    startQuiz() {
        if (!this.currentLesson) return;
        
        this.currentQuizIndex = 0;
        this.quizAnswers = [];
        this.showQuizQuestion();
    }
    
    showQuizQuestion() {
        const lesson = this.currentLesson;
        const questionIndex = this.currentQuizIndex;
        const question = lesson.quiz[questionIndex];
        
        if (!question) return;
        
        const container = document.querySelector('.quiz-question-container');
        const currentSpan = document.querySelector('.quiz-current');
        
        if (currentSpan) {
            currentSpan.textContent = questionIndex + 1;
        }
        
        container.innerHTML = `
            <div class="quiz-question">
                <h4>${question.question}</h4>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" data-index="${index}">
                            ${option}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    handleQuizAnswer(optionElement) {
        const selectedIndex = parseInt(optionElement.dataset.index);
        const question = this.currentLesson.quiz[this.currentQuizIndex];
        const isCorrect = selectedIndex === question.correct;
        
        // Store answer
        this.quizAnswers.push({
            questionIndex: this.currentQuizIndex,
            selectedIndex,
            correct: isCorrect
        });
        
        // Show feedback
        this.showQuizFeedback(optionElement, isCorrect, question.explanation);
        
        // Move to next question after delay
        setTimeout(() => {
            this.currentQuizIndex++;
            if (this.currentQuizIndex < this.currentLesson.quiz.length) {
                this.showQuizQuestion();
            } else {
                this.showQuizResults();
            }
        }, 2000);
    }
    
    showQuizFeedback(selectedOption, isCorrect, explanation) {
        const options = document.querySelectorAll('.quiz-option');
        
        options.forEach(option => {
            option.disabled = true;
            if (option === selectedOption) {
                option.classList.add(isCorrect ? 'correct' : 'incorrect');
            }
        });
        
        // Show correct answer if wrong
        if (!isCorrect) {
            const correctIndex = this.currentLesson.quiz[this.currentQuizIndex].correct;
            options[correctIndex].classList.add('correct');
        }
        
        // Show explanation
        const container = document.querySelector('.quiz-question-container');
        const explanationDiv = document.createElement('div');
        explanationDiv.className = 'quiz-explanation';
        explanationDiv.innerHTML = `
            <p><strong>${isCorrect ? '✅ Corretto!' : '❌ Sbagliato!'}</strong></p>
            <p>${explanation}</p>
        `;
        container.appendChild(explanationDiv);
    }
    
    showQuizResults() {
        const correctAnswers = this.quizAnswers.filter(a => a.correct).length;
        const totalQuestions = this.currentLesson.quiz.length;
        const percentage = Math.round((correctAnswers / totalQuestions) * 100);
        
        // Calculate time spent
        const timeSpent = Math.round((Date.now() - this.lessonStartTime) / 1000 / 60); // minutes
        
        // Save lesson progress
        const progressData = {
            completed: true,
            score: percentage,
            timeSpent: timeSpent,
            completedDate: new Date().toISOString()
        };
        
        saveLessonProgress(this.currentLesson.id, progressData);
        
        // Update gamification
        if (window.gamification) {
            window.gamification.completeLesson(this.currentLesson.id, percentage, timeSpent);
        }
        
        // Show results section
        const sections = document.querySelectorAll('.lesson-section');
        const currentSection = document.querySelector('.lesson-section.active');
        const resultsSection = document.querySelector('[data-section="results"]');
        
        currentSection.classList.remove('active');
        resultsSection.classList.add('active');
        
        // Populate results
        const resultsContainer = document.querySelector('.results-container');
        resultsContainer.innerHTML = `
            <div class="results-summary">
                <div class="results-score">
                    <div class="score-circle ${percentage >= 80 ? 'excellent' : percentage >= 60 ? 'good' : 'needs-improvement'}">
                        <span class="score-percentage">${percentage}%</span>
                    </div>
                    <p class="score-text">${this.getScoreMessage(percentage)}</p>
                </div>
                
                <div class="results-stats">
                    <div class="result-stat">
                        <span class="stat-label">Risposte corrette:</span>
                        <span class="stat-value">${correctAnswers} / ${totalQuestions}</span>
                    </div>
                    <div class="result-stat">
                        <span class="stat-label">Tempo impiegato:</span>
                        <span class="stat-value">${timeSpent} minuti</span>
                    </div>
                    <div class="result-stat">
                        <span class="stat-label">XP guadagnati:</span>
                        <span class="stat-value">+${this.currentLesson.xp}</span>
                    </div>
                </div>
                
                <div class="results-actions">
                    <button class="lesson-nav-btn" onclick="app.closeModal()">
                        Continua <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    }
    
    getScoreMessage(percentage) {
        if (percentage >= 90) return "¡Excelente! Sei pronta per la Spagna! 🇪🇸";
        if (percentage >= 80) return "¡Muy bien! Ottimo lavoro! 👏";
        if (percentage >= 70) return "¡Bien! Buon risultato! 👍";
        if (percentage >= 60) return "Non male, ma puoi fare meglio! 💪";
        return "Riprova la lezione per migliorare! 📚";
    }
    
    closeModal() {
        const modal = document.getElementById('lesson-modal');
        if (modal) {
            modal.classList.remove('active');
        }
        
        // Reset lesson state
        this.currentLesson = null;
        this.lessonStartTime = null;
        this.currentQuizIndex = 0;
        this.quizAnswers = [];
        
        // Refresh UI
        this.loadLessonsGrid();
        if (window.gamification) {
            window.gamification.updateUI();
        }
    }
}

// ===== INITIALIZE APP =====
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new SpanishLearningApp();
});

// ===== PWA SUPPORT =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// ===== ADDITIONAL CSS FOR LESSON CONTENT =====
const additionalStyles = `
<style>
.lesson-content {
    max-height: 70vh;
    overflow-y: auto;
}

.lesson-section {
    display: none;
    padding: 20px 0;
}

.lesson-section.active {
    display: block;
    animation: fadeIn 0.3s ease;
}

.lesson-stats {
    display: flex;
    gap: 16px;
    margin: 16px 0;
    padding: 12px;
    background: var(--light-gray);
    border-radius: var(--radius-small);
}

.lesson-stats span {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: var(--font-size-sm);
    color: var(--text-light);
}

.vocabulary-grid {
    display: grid;
    gap: 16px;
    margin: 20px 0;
}

.vocabulary-card {
    background: var(--light-gray);
    border-radius: var(--radius-medium);
    padding: 16px;
    text-align: center;
    position: relative;
}

.spanish-word {
    font-size: var(--font-size-lg);
    font-weight: 600;
    color: var(--primary-red);
    margin-bottom: 8px;
}

.italian-word {
    font-size: var(--font-size-md);
    color: var(--text-dark);
    margin-bottom: 4px;
}

.pronunciation {
    font-size: var(--font-size-sm);
    color: var(--text-light);
    font-style: italic;
    margin-bottom: 12px;
}

.phrases-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin: 20px 0;
}

.phrase-card {
    background: var(--light-gray);
    border-radius: var(--radius-medium);
    padding: 16px;
    position: relative;
}

.phrase-context {
    font-size: var(--font-size-xs);
    color: var(--text-light);
    text-transform: uppercase;
    font-weight: 600;
    margin-bottom: 8px;
}

.phrase-spanish {
    font-size: var(--font-size-md);
    font-weight: 600;
    color: var(--primary-red);
    margin-bottom: 4px;
}

.phrase-italian {
    font-size: var(--font-size-sm);
    color: var(--text-light);
}

.lesson-nav {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    margin-top: 24px;
}

.lesson-nav-btn {
    flex: 1;
    background: var(--spanish-gradient);
    color: var(--white);
    border: none;
    padding: 12px 20px;
    border-radius: var(--radius-medium);
    font-size: var(--font-size-md);
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-fast);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.lesson-nav-btn.secondary {
    background: var(--medium-gray);
    color: var(--text-dark);
}

.lesson-nav-btn:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
}

.quiz-progress {
    text-align: center;
    margin-bottom: 20px;
    font-size: var(--font-size-lg);
    font-weight: 600;
    color: var(--primary-red);
}

.quiz-question h4 {
    font-size: var(--font-size-lg);
    margin-bottom: 20px;
    text-align: center;
}

.quiz-options {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.quiz-option {
    background: var(--white);
    border: 2px solid var(--medium-gray);
    border-radius: var(--radius-medium);
    padding: 16px;
    font-size: var(--font-size-md);
    cursor: pointer;
    transition: all var(--transition-fast);
    text-align: left;
}

.quiz-option:hover {
    border-color: var(--primary-red);
    background: var(--light-gray);
}

.quiz-option.correct {
    background: var(--olive-green);
    color: var(--white);
    border-color: var(--olive-green);
}

.quiz-option.incorrect {
    background: var(--primary-red);
    color: var(--white);
    border-color: var(--primary-red);
}

.quiz-explanation {
    margin-top: 16px;
    padding: 16px;
    background: var(--light-gray);
    border-radius: var(--radius-medium);
    border-left: 4px solid var(--primary-red);
}

.results-summary {
    text-align: center;
}

.score-circle {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    border: 8px solid;
}

.score-circle.excellent {
    border-color: var(--olive-green);
    background: linear-gradient(135deg, #F1F8E9 0%, #DCEDC8 100%);
}

.score-circle.good {
    border-color: var(--accent-yellow);
    background: linear-gradient(135deg, #FFFDE7 0%, #FFF9C4 100%);
}

.score-circle.needs-improvement {
    border-color: var(--secondary-orange);
    background: linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%);
}

.score-percentage {
    font-size: var(--font-size-xxl);
    font-weight: 700;
    color: var(--text-dark);
}

.score-text {
    font-size: var(--font-size-lg);
    font-weight: 600;
    color: var(--primary-red);
    margin-bottom: 24px;
}

.results-stats {
    background: var(--light-gray);
    border-radius: var(--radius-medium);
    padding: 20px;
    margin: 20px 0;
}

.result-stat {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px solid var(--medium-gray);
}

.result-stat:last-child {
    border-bottom: none;
}

.stat-label {
    color: var(--text-light);
}

.stat-value {
    font-weight: 600;
    color: var(--primary-red);
}

@media (min-width: 768px) {
    .vocabulary-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .quiz-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);
