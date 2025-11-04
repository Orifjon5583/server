const allQuestions = {
    stage1: [
        // Asosiy navigatsiya va ma'lumot olish
        { question: "Hozirgi papkadagi fayllar ro'yxatini qaysi buyruq ko'rsatadi?", type: 'mc', answers: [{ text: "list", correct: false }, { text: "ls", correct: true }, { text: "dir", correct: false }] },
        { question: "Boshqa papkaga o'tish uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "cd", correct: true }, { text: "move", correct: false }, { text: "go", correct: false }] },
        { question: "Hozirgi to'liq manzilni (path) ko'rsatadigan buyruq qaysi?", type: 'mc', answers: [{ text: "path", correct: false }, { text: "whereami", correct: false }, { text: "pwd", correct: true }] },
        { question: "Terminal ekranini tozalash uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "clear", correct: true }, { text: "cls", correct: false }, { text: "clean", correct: false }] },
        { question: "Serverdan ulanishni uzish (chiqish) uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "logout", correct: false }, { text: "disconnect", correct: false }, { text: "exit", correct: true }] },
        
        // Fayllar bilan ishlash
        { question: "Faylni nusxalash uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "copy", correct: false }, { text: "cp", correct: true }, { text: "duplicate", correct: false }] },
        { question: "Faylni yoki papkani o'chirish uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "rm", correct: true }, { text: "del", correct: false }, { text: "erase", correct: false }] },
        { question: "Fayl nomini o'zgartirish yoki uni boshqa joyga ko'chirish uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "rename", correct: false }, { text: "mv", correct: true }, { text: "shift", correct: false }] },
        { question: "Bo'sh fayl yaratish yoki faylning o'zgarish sanasini yangilash uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "create", correct: false }, { text: "new", correct: false }, { text: "touch", correct: true }] },
        { question: "Yangi papka yaratish uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "mkdir", correct: true }, { text: "newfolder", correct: false }, { text: "createdir", correct: false }] },

        // Tizim haqida ma'lumot
        { question: "Diskdagi bo'sh joyni tekshirish uchun qaysi buyruq ishlatiladi?", type: 'mc', answers: [{ text: "disk -s", correct: false }, { text: "df -h", correct: true }, { text: "space -all", correct: false }] },
        { question: "Papkaning hajmini ko'rsatadigan buyruq qaysi?", type: 'mc', answers: [{ text: "size", correct: false }, { text: "du -sh", correct: true }, { text: "dirsize", correct: false }] },
        { question: "Hozirgi foydalanuvchi nomini ko'rsatadigan buyruq qaysi?", type: 'mc', answers: [{ text: "who", correct: false }, { text: "user", correct: false }, { text: "whoami", correct: true }] },
        { question: "Buyruq haqida yordamchi qo'llanmani ko'rsatadigan buyruq qaysi?", type: 'mc', answers: [{ text: "help", correct: false }, { text: "man", correct: true }, { text: "guide", correct: false }] },
        { question: "Hozirda ishlayotgan jarayonlar (protsesslar) ro'yxatini ko'rsatadigan buyruq qaysi?", type: 'mc', answers: [{ text: "proc", correct: false }, { text: "ps", correct: true }, { text: "tasks", correct: false }] }
    ],
    stage2: [
        { question: "Hozirgi to'liq manzilni (path) ekranga chiqaradigan buyruqni yozing.", type: 'written', correctAnswer: "pwd" },
        { question: "'images' nomli yangi papka yaratadigan buyruqni yozing.", type: 'written', correctAnswer: "mkdir images" },
        { question: "'config.txt' nomli faylning ichidagi ma'lumotni ko'rsatadigan buyruqni yozing.", type: 'written', correctAnswer: "cat config.txt" },
        { question: "'index.html' nomli bo'sh fayl yaratish uchun buyruq yozing.", type: 'written', correctAnswer: "touch index.html" },
        { question: "'old_name.txt' faylining nomini 'new_name.txt' ga o'zgartiradigan buyruqni yozing.", type: 'written', correctAnswer: "mv old_name.txt new_name.txt" },
        { question: "Fayllar ro'yxatini barcha ma'lumotlari (huquqlar, egasi, hajmi) va yashirin fayllar bilan ko'rsatadigan buyruqni yozing.", type: 'written', correctAnswer: "ls -la" },
        { question: "'old.log' nomli faylni o'chirib tashlaydigan buyruqni yozing.", type: 'written', correctAnswer: "rm old.log" },
        { question: "'src' nomli papkani 'backup' nomli papkaga nusxalash uchun buyruq yozing (ichidagi barcha fayllar bilan).", type: 'written', correctAnswer: "cp -r src backup" },
        { question: "'report.txt' faylining birinchi 5 qatorini ko'rsatadigan buyruqni yozing.", type: 'written', correctAnswer: "head -n 5 report.txt" },
        { question: "'server.log' faylining oxirgi 20 qatorini ko'rsatadigan buyruqni yozing.", type: 'written', correctAnswer: "tail -n 20 server.log" },
        { question: "Bo'sh 'data' nomli papkani o'chiradigan buyruqni yozing.", type: 'written', correctAnswer: "rmdir data" },
        { question: "Fayl ichidan 'error' so'zini qidiradigan buyruqni yozing (fayl nomi: app.log).", type: 'written', correctAnswer: "grep error app.log" },
        { question: "Hozirgi vaqt va sanani ko'rsatadigan buyruqni yozing.", type: 'written', correctAnswer: "date" },
        { question: "Barcha ishlayotgan jarayonlar haqida to'liq ma'lumotni ko'rsatadigan buyruqni yozing.", type: 'written', correctAnswer: "ps aux" },
        { question: "ID raqami 1234 bo'lgan jarayonni to'xtatadigan buyruqni yozing.", type: 'written', correctAnswer: "kill 1234" }
    ],
    stage3: [
        { question: "Amaliyot: 'htop' dasturini o'rnatish uchun to'liq buyruqni yozing.", type: 'practical', correctAnswer: "sudo apt install htop" },
        { question: "Amaliyot: 'temp' nomli papkani va uning ichidagi barcha fayllarni majburan o'chirib tashlash uchun buyruq yozing.", type: 'practical', correctAnswer: "rm -rf temp" },
        { question: "Amaliyot: Serverni xavfsiz ravishda qayta ishga tushirish uchun buyruq yozing.", type: 'practical', correctAnswer: "sudo reboot" },
        { question: "Amaliyot: '/var/www/html' papkasining egaligini 'ubuntu' foydalanuvchisiga o'tkazadigan buyruqni yozing (ichidagi barcha fayllar bilan).", type: 'practical', correctAnswer: "sudo chown -R ubuntu:ubuntu /var/www/html" },
        { question: "Amaliyot: 'run.sh' faylini egasi uchun o'qish, yozish va ishga tushirish (7), boshqalar uchun faqat o'qish (4) huquqini beradigan buyruqni yozing.", type: 'practical', correctAnswer: "chmod 744 run.sh" },
        { question: "Amaliyot: google.com saytiga 5 marta so'rov yuborib, ulanishni tekshirish uchun buyruq yozing.", type: 'practical', correctAnswer: "ping -c 5 google.com" },
        { question: "Amaliyot: 'https://example.com/file.zip' manzilidan faylni 'new_file.zip' nomi bilan saqlab oladigan buyruq yozing.", type: 'practical', correctAnswer: "wget -O new_file.zip https://example.com/file.zip" },
        { question: "Amaliyot: 'apache2' xizmatini (servisini) qayta ishga tushirish uchun buyruq yozing.", type: 'practical', correctAnswer: "sudo systemctl restart apache2" },
        { question: "Amaliyot: '/home/ubuntu' papkasi ichidan hajmi 10MB dan katta bo'lgan fayllarni topish uchun buyruq yozing.", type: 'practical', correctAnswer: "find /home/ubuntu -size +10M" },
        { question: "Amaliyot: '/var/www' papkasini 'backup.tar.gz' nomli arxivga solish va siqish (compress) uchun buyruq yozing.", type: 'practical', correctAnswer: "tar -czvf backup.tar.gz /var/www" },
        { question: "Amaliyot: 'backup.tar.gz' arxivini hozirgi papkaga ochish (extract) uchun buyruq yozing.", type: 'practical', correctAnswer: "tar -xzvf backup.tar.gz" },
        { question: "Amaliyot: 'server.log' faylini jonli kuzatib borish (yangi qo'shilgan qatorlarni darhol ko'rsatish) uchun buyruq yozing.", type: 'practical', correctAnswer: "tail -f server.log" },
        { question: "Amaliyot: ID raqami 5678 bo'lgan jarayonni majburan to'xtatish (o'ldirish) uchun buyruq yozing.", type: 'practical', correctAnswer: "sudo kill -9 5678" },
        { question: "Amaliyot: 'nginx' nomli dasturni serverdan butunlay o'chirib tashlash uchun buyruq yozing.", type: 'practical', correctAnswer: "sudo apt remove nginx" },
        { question: "Amaliyot: Fayllar ro'yxatini odam o'qiy oladigan formatda, yashirin fayllar bilan va batafsil ko'rsatadigan buyruqni yozing.", type: 'practical', correctAnswer: "ls -lah" }
    ]
};

// HTML elementlarini topib olamiz
const stageSelectionContainer = document.getElementById('stage-selection');
const quizContentContainer = document.getElementById('quiz-content');
const questionContainer = document.getElementById('question-container');
const answerContainer = document.getElementById('answer-container');
const feedbackContainer = document.getElementById('feedback-container');
const nextBtn = document.getElementById('next-btn');
const mainMenuBtn = document.getElementById('main-menu-btn');
const progressContainer = document.getElementById('progress-container');
const mainTitle = document.getElementById('main-title');

let currentQuestions = [];
let currentQuestionIndex = 0;

// Bosqichni tanlash
stageSelectionContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('stage-btn')) {
        const stage = e.target.dataset.stage;
        startQuiz(stage);
    }
});

function startQuiz(stage) {
    currentQuestions = allQuestions[`stage${stage}`];
    currentQuestionIndex = 0;
    
    stageSelectionContainer.style.display = 'none';
    quizContentContainer.style.display = 'block';
    mainTitle.innerText = `${stage}-Bosqich Quizi`;
    
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    progressContainer.innerText = `${currentQuestionIndex + 1}/${currentQuestions.length}-Savol`;
    questionContainer.innerText = currentQuestion.question;

    if (currentQuestion.type === 'mc') {
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('btn');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.addEventListener('click', selectAnswer);
            answerContainer.appendChild(button);
        });
    } else { // 'written' yoki 'practical'
        const input = document.createElement('input');
        input.type = 'text';
        input.classList.add('written-answer-input');
        input.placeholder = 'Buyruqni shu yerga yozing...';
        
        const submitButton = document.createElement('button');
        submitButton.innerText = 'Tekshirish';
        submitButton.classList.add('submit-btn');
        
        answerContainer.appendChild(input);
        answerContainer.appendChild(submitButton);

        submitButton.addEventListener('click', () => checkWrittenAnswer(input.value.trim()));
        input.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                checkWrittenAnswer(input.value.trim());
            }
        });
         input.focus();
    }
}

function resetState() {
    nextBtn.style.display = 'none';
    mainMenuBtn.style.display = 'none';
    feedbackContainer.innerText = '';
    answerContainer.innerHTML = '';
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';
    
    showFeedback(isCorrect);

    Array.from(answerContainer.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === 'true');
        button.disabled = true;
    });
    
    showControls();
}

function checkWrittenAnswer(userAnswer) {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const isCorrect = userAnswer.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    
    showFeedback(isCorrect, currentQuestion.correctAnswer);
    
    answerContainer.querySelector('input').disabled = true;
    answerContainer.querySelector('button').disabled = true;

    showControls();
}

function showFeedback(isCorrect, correctAnswerText) {
    if (isCorrect) {
        feedbackContainer.innerText = "To'g'ri! 👍";
        feedbackContainer.style.color = '#28a745';
    } else {
        let feedbackText = "Xato! 👎";
        if (correctAnswerText) {
            feedbackText += ` To'g'ri javob: ${correctAnswerText}`;
        }
        feedbackContainer.innerText = feedbackText;
        feedbackContainer.style.color = '#dc3545';
    }
}

function setStatusClass(element, correct) {
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('incorrect');
    }
}

function showControls() {
    if (currentQuestions.length > currentQuestionIndex + 1) {
        nextBtn.innerText = "Keyingi Savol";
        nextBtn.style.display = 'inline-block';
    } else {
        mainMenuBtn.innerText = "Boshqa bosqichni tanlash";
        mainMenuBtn.style.display = 'inline-block';
        feedbackContainer.innerText += "\nSiz bu bosqichni muvaffaqiyatli yakunladingiz!";
    }
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});

mainMenuBtn.addEventListener('click', () => {
    quizContentContainer.style.display = 'none';
    stageSelectionContainer.style.display = 'flex';
    mainTitle.innerText = "Linux Buyruqlari Bo'yicha Ekspert Quiz";
});