const questions = [
    {
        question: "ماذا تفعل إذا أصيب شخص بجرح بسيط؟",
        answers: [
            "أضع عليه معجون أسنان",
            "أغسله بالماء النظيف وأغطيه بضمادة",
            "أتركه مكشوفاً ليتعرض للهواء"
        ],
        correct: 1
    },
    {
        question: "ما هو التصرف الصحيح عند حدوث حرق بسيط؟",
        answers: [
            "أضع عليه الثلج مباشرة",
            "أضع يدي تحت الماء البارد لمدة 10 دقائق",
            "أضع عليه الزيت"
        ],
        correct: 1
    },
    {
        question: "كيف توقف نزيف الأنف؟",
        answers: [
            "أرجع رأسي للخلف",
            "أضغط على مقدمة الأنف وأميل رأسي للأمام قليلاً",
            "أستلقي على ظهري"
        ],
        correct: 1
    },
    {
        question: "رقم الإسعاف في حالات الطوارئ هو:",
        answers: [
            "999",
            "123",
            "911"
        ],
        correct: 0 // Assuming 999 or local emergency number, adjusting to generic context if needed.
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const questionElement = document.getElementById('question');
    const buttons = document.querySelectorAll('.answer-section .btn');
    const nextBtn = document.getElementById('next-btn');
    const scoreElement = document.getElementById('score');

    if (currentQuestion < questions.length) {
        questionElement.textContent = questions[currentQuestion].question;
        buttons.forEach((btn, index) => {
            btn.textContent = questions[currentQuestion].answers[index];
            btn.style.backgroundColor = 'var(--secondary-color)';
            btn.disabled = false;
            btn.style.display = 'inline-block';
        });
        nextBtn.style.display = 'none';
        scoreElement.style.display = 'none';
    } else {
        showScore();
    }
}

function checkAnswer(selectedIndex) {
    const buttons = document.querySelectorAll('.answer-section .btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (selectedIndex === questions[currentQuestion].correct) {
        buttons[selectedIndex].style.backgroundColor = 'var(--accent-color)';
        score++;
    } else {
        buttons[selectedIndex].style.backgroundColor = 'var(--danger-color)';
        buttons[questions[currentQuestion].correct].style.backgroundColor = 'var(--accent-color)';
    }

    buttons.forEach(btn => btn.disabled = true);
    nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function showScore() {
    const quizContainer = document.getElementById('quiz');
    quizContainer.innerHTML = `
        <h2 style="color: var(--primary-color); text-align: center;">انتهى الاختبار! 🎉</h2>
        <p style="font-size: 1.5rem; text-align: center; margin-top: 1rem;">نتيجتك هي: ${score} من ${questions.length}</p>
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn" onclick="location.reload()">إعادة الاختبار</button>
        </div>
    `;
}

// Initialize quiz if on assessment page
if (document.getElementById('quiz')) {
    loadQuestion();
}
