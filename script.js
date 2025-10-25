// Quiz Data
const quizData = [
    {
        question: "ما هي الفائدة الرئيسية من استخدام الرسوم المتحركة في التعليم؟",
        options: {
            a: "تجعل التعلم أكثر متعة",
            b: "تساعد على فهم المفاهيم المعقدة",
            c: "توفير الوقت في الشرح",
            d: "جميع ما سبق"
        },
        correct: "d",
        explanation: "الرسوم المتحركة تجمع بين المتعة والفهم العميق وتوفير الوقت في الشرح!"
    },
    {
        question: "أي من هذه الأمثلة يوضح أفضل استخدام للرسوم المتحركة؟",
        options: {
            a: "عرض نص طويل",
            b: "شرح حركة الكواكب حول الشمس",
            c: "قراءة قائمة أرقام",
            d: "عرض صورة ثابتة"
        },
        correct: "b",
        explanation: "حركة الكواكب مثال مثالي لاستخدام الرسوم المتحركة في شرح المفاهيم العلمية!"
    },
    {
        question: "كيف تساعد المؤثرات الصوتية في التعلم؟",
        options: {
            a: "تشتت الانتباه",
            b: "تعزز الذاكرة والتركيز",
            c: "تجعل التعلم صعباً",
            d: "لا تأثير لها"
        },
        correct: "b",
        explanation: "المؤثرات الصوتية المناسبة تعزز الذاكرة وتزيد من التركيز!"
    }
];

// Global Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let audioContext = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    // Initialize audio context
    initAudio();

    // Initialize videos
    initializeVideos();

    // Initialize text animations
    initTextAnimations();

    // Initialize quiz if on quiz page
    if (document.getElementById('quizQuestion')) {
        initQuiz();
    }

    // Initialize planet animation
    initPlanetAnimation();
}

// Audio Functions
function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.log('Web Audio API not supported');
    }
}

function playSound(type) {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch (type) {
        case 'success':
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            break;
        case 'click':
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            break;
        case 'notification':
            oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(880, audioContext.currentTime + 0.1);
            break;
    }

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Text Animation Functions
function initTextAnimations() {
    const animatedTexts = document.querySelectorAll('.animated-text');

    animatedTexts.forEach((text, index) => {
        const delay = parseInt(text.dataset.delay) || index * 1000;

        setTimeout(() => {
            text.classList.add('visible');
        }, delay);
    });
}

// Video Functions
function initializeVideos() {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.muted = false;
        video.volume = 0.8;
    });
}

function toggleAudio() {
    const video = document.querySelector('.lesson-video');
    if (video) {
        video.muted = !video.muted;
        playSound('click');
    }
}

function toggleSubtitles() {
    // This would toggle subtitles if implemented
    playSound('notification');
    alert('ميزة الترجمة قيد التطوير');
}

// Planet Animation Functions
function initPlanetAnimation() {
    const planet = document.getElementById('planet');
    if (planet) {
        planet.addEventListener('click', function () {
            this.classList.toggle('animating');
            playSound('click');
        });
    }
}

function startPlanetAnimation() {
    const planet = document.getElementById('planet');
    if (planet) {
        planet.classList.add('animating');
        playSound('success');

        // Stop animation after 6 seconds
        setTimeout(() => {
            planet.classList.remove('animating');
        }, 6000);
    }
}

// Quiz Functions
function initQuiz() {
    showQuestion();
    updateProgress();
}

function showQuestion() {
    const question = quizData[currentQuestion];
    const questionTitle = document.getElementById('questionTitle');
    const questionText = document.getElementById('questionText');
    const quizOptions = document.getElementById('quizOptions');

    if (questionTitle) questionTitle.textContent = `السؤال ${currentQuestion + 1}`;
    if (questionText) questionText.textContent = question.question;

    if (quizOptions) {
        quizOptions.innerHTML = '';

        Object.entries(question.options).forEach(([key, value]) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.dataset.answer = key;
            button.onclick = () => selectAnswer(key);

            button.innerHTML = `
                <span class="option-letter">${getArabicLetter(key)}</span>
                <span class="option-text">${value}</span>
            `;

            quizOptions.appendChild(button);
        });
    }

    // Hide feedback and navigation buttons
    const feedback = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('nextBtn');
    const finishBtn = document.getElementById('finishBtn');

    if (feedback) feedback.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (finishBtn) finishBtn.style.display = 'none';

    selectedAnswer = null;
}

function getArabicLetter(letter) {
    const letters = {
        'a': 'أ',
        'b': 'ب',
        'c': 'ج',
        'd': 'د'
    };
    return letters[letter] || letter;
}

function selectAnswer(answer) {
    selectedAnswer = answer;
    const options = document.querySelectorAll('.option-btn');

    options.forEach(option => {
        option.classList.remove('selected');
        if (option.dataset.answer === answer) {
            option.classList.add('selected');
        }
    });

    playSound('click');

    // Show feedback after a short delay
    setTimeout(() => {
        showFeedback(answer);
    }, 500);
}

function showFeedback(answer) {
    const question = quizData[currentQuestion];
    const feedback = document.getElementById('quizFeedback');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackText = document.getElementById('feedbackText');
    const nextBtn = document.getElementById('nextBtn');
    const finishBtn = document.getElementById('finishBtn');

    const isCorrect = answer === question.correct;

    if (isCorrect) {
        score++;
        playSound('success');
    } else {
        playSound('notification');
    }

    // Update option buttons
    const options = document.querySelectorAll('.option-btn');
    options.forEach(option => {
        option.classList.remove('correct', 'incorrect');
        if (option.dataset.answer === question.correct) {
            option.classList.add('correct');
        } else if (option.dataset.answer === answer && !isCorrect) {
            option.classList.add('incorrect');
        }
    });

    // Show feedback
    if (feedback) {
        feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.style.display = 'block';
    }

    if (feedbackIcon) {
        feedbackIcon.className = `feedback-icon ${isCorrect ? 'correct' : 'incorrect'}`;
        feedbackIcon.textContent = isCorrect ? '✓' : '✗';
    }

    if (feedbackText) {
        feedbackText.textContent = question.explanation;
    }

    // Show navigation button
    if (currentQuestion < quizData.length - 1) {
        if (nextBtn) nextBtn.style.display = 'inline-flex';
    } else {
        if (finishBtn) finishBtn.style.display = 'inline-flex';
    }
}

function nextQuestion() {
    currentQuestion++;
    updateProgress();
    showQuestion();
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    if (progressFill) {
        const progress = ((currentQuestion + 1) / quizData.length) * 100;
        progressFill.style.width = `${progress}%`;
    }

    if (progressText) {
        progressText.textContent = `السؤال ${currentQuestion + 1} من ${quizData.length}`;
    }
}

function showResults() {
    const quizQuestion = document.getElementById('quizQuestion');
    const quizResults = document.getElementById('quizResults');
    const scoreNumber = document.getElementById('scoreNumber');
    const scoreText = document.getElementById('scoreText');
    const successImage = document.querySelector('.success-image');

    if (quizQuestion) quizQuestion.style.display = 'none';
    if (quizResults) quizResults.style.display = 'block';

    if (scoreNumber) scoreNumber.textContent = score;

    if (scoreText) {
        let message = '';
        if (score === quizData.length) {
            message = 'نتيجة ممتازة! أنت خبير في التعلم التفاعلي!';
            playSound('success');
        } else if (score >= quizData.length * 0.7) {
            message = 'نتيجة جيدة جداً! لديك فهم ممتاز للموضوع';
            playSound('success');
        } else if (score >= quizData.length * 0.5) {
            message = 'نتيجة مقبولة، حاول مراجعة الدرس مرة أخرى';
        } else {
            message = 'يُنصح بمراجعة الدرس مرة أخرى لفهم أفضل';
        }
        scoreText.textContent = message;
    }

    // Show success image
    if (successImage) {
        successImage.style.display = 'block';
        successImage.style.opacity = '1';
    }

    // Show celebration video
    const celebrationVideo = document.querySelector('.celebration-video');
    if (celebrationVideo) {
        celebrationVideo.style.display = 'block';
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;

    const quizQuestion = document.getElementById('quizQuestion');
    const quizResults = document.getElementById('quizResults');
    const celebrationVideo = document.querySelector('.celebration-video');

    if (quizQuestion) quizQuestion.style.display = 'block';
    if (quizResults) quizResults.style.display = 'none';
    if (celebrationVideo) celebrationVideo.style.display = 'none';

    updateProgress();
    showQuestion();
    playSound('click');
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Add click sound
            playSound('click');
        });
    });

    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button, .cta-button, .nav-button');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            playSound('click');
        });
    });
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        // Set images to be visible immediately
        img.style.opacity = '1';
        img.style.transition = 'opacity 0.5s ease';

        // Add loading animation for specific loading images
        if (img.src.includes('loading-animation')) {
            img.style.animation = 'spin 2s linear infinite';
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function () {
    const animatedElements = document.querySelectorAll('.feature-card, .animated-text');

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Add keyboard navigation for quiz
document.addEventListener('keydown', function (e) {
    if (document.getElementById('quizQuestion')) {
        switch (e.key) {
            case '1':
                selectAnswer('a');
                break;
            case '2':
                selectAnswer('b');
                break;
            case '3':
                selectAnswer('c');
                break;
            case '4':
                selectAnswer('d');
                break;
            case 'Enter':
                if (selectedAnswer) {
                    const nextBtn = document.getElementById('nextBtn');
                    const finishBtn = document.getElementById('finishBtn');

                    if (nextBtn && nextBtn.style.display !== 'none') {
                        nextQuestion();
                    } else if (finishBtn && finishBtn.style.display !== 'none') {
                        showResults();
                    }
                }
                break;
        }
    }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next question
            if (document.getElementById('quizQuestion') && selectedAnswer) {
                const nextBtn = document.getElementById('nextBtn');
                if (nextBtn && nextBtn.style.display !== 'none') {
                    nextQuestion();
                }
            }
        } else {
            // Swipe right - previous question (if implemented)
            playSound('notification');
        }
    }
}
