const sorular = [
    {
        soru: "En sevdiğim yemek hangisi?",
        secenekler: ["Mantı", "Tavuk pilav", "Hamburger", "Yaprak sarma"],
        dogruCevap: 1
    },
    {
        soru: "En sevdiğim renk hangisi?",
        secenekler: ["Pembe", "Siyah", "Mavi", "Mor"],
        dogruCevap: 2
    },
    {
        soru: "Tanıştığımız gün ne giymiştim?",
        secenekler: [
            "Beyaz tişört ve kot pantolon",
            "Siyah üst ve bej renk alt",
            "Bej elbise ve beyaz ceket",
            "Gri kazak ve siyah pantolon"
        ],
        dogruCevap: 1
    },
    {
        soru: "Hiç yemediğim şey nedir?",
        secenekler: ["Brokoli", "Sakatat", "Mantar", "Balık"],
        dogruCevap: 3
    },
    {
        soru: "En çok kızdığım şey nedir?",
        secenekler: [
            "Dışarıdan geç dönmek",
            "Habersiz bir şey yapmak",
            "Karşı cins",
            "Görüldü atmak"
        ],
        dogruCevap: 2
    },
    {
        soru: "En sevmediğim akrabamın ismi nedir?",
        secenekler: ["Kadri", "Şükrü", "Hikmet", "Sabri"],
        dogruCevap: 0
    },
    {
        soru: "Senin en çok hangi huyunu sevmem?",
        secenekler: [
            "Çok çalışmanı",
            "Kıyafetime karışmanı",
            "Kavga sırasında üste çıkmanı",
            "Hepsi"
        ],
        dogruCevap: 2
    },
    {
        soru: "Yemeklerin yanında en çok ne içerim?",
        secenekler: ["Ayran", "Fanta", "Lipton", "Kola"],
        dogruCevap: 3
    },
    {
        soru: "Beni en çok ne mutlu eder?",
        secenekler: [
            "Alışveriş yapmak",
            "Sen ❤️",
            "Uyumak",
            "Yemek yemek"
        ],
        dogruCevap: 1
    },
    {
        soru: "Piyangodan büyük ikramiye çıksa ne yapardım?",
        secenekler: [
            "Dünya turuna çıkardım",
            "Ev ve araba alırdım",
            "Birlikte harcardık",
            "Bankaya yatırıp biriktirirdim"
        ],
        dogruCevap: 2
    }
];

let mevcutSoruIndex = 0;
let skor = 0;
let yanlislar = [];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionCounter = document.getElementById("question-counter");
const scoreBadge = document.getElementById("score-badge");
const progress = document.getElementById("progress");
const wrongAnswersBox = document.getElementById("wrong-answers-box");

startBtn.addEventListener("click", testiBaslat);
restartBtn.addEventListener("click", testiBaslat);

function testiBaslat() {
    mevcutSoruIndex = 0;
    skor = 0;
    yanlislar = [];
    wrongAnswersBox.style.display = "none";
    wrongAnswersBox.innerHTML = "";
    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");
    soruyuGoster();
}

function soruyuGoster() {
    const suankiSoru = sorular[mevcutSoruIndex];
    questionText.innerText = suankiSoru.soru;
    questionCounter.innerText = `Soru ${mevcutSoruIndex + 1} / ${sorular.length}`;
    scoreBadge.innerText = `Skor: ${skor}`;
    
    const ilerlemeYuzdesi = (mevcutSoruIndex / sorular.length) * 100;
    progress.style.width = `${ilerlemeYuzdesi}%`;

    optionsContainer.innerHTML = "";

    suankiSoru.secenekler.forEach((secenek, index) => {
        const button = document.createElement("button");
        button.innerText = secenek;
        button.classList.add("option-btn");
        button.addEventListener("click", () => cevabiKontrolEt(index, button));
        optionsContainer.appendChild(button);
    });
}

function cevabiKontrolEt(secilenIndex, secilenButon) {
    const suankiSoru = sorular[mevcutSoruIndex];
    const dogruIndex = suankiSoru.dogruCevap;
    const tumButonlar = optionsContainer.querySelectorAll(".option-btn");

    tumButonlar.forEach(btn => btn.disabled = true);

    if (secilenIndex === dogruIndex) {
        secilenButon.classList.add("correct");
        skor++;
        scoreBadge.innerText = `Skor: ${skor}`;
    } else {
        secilenButon.classList.add("wrong");
        tumButonlar[dogruIndex].classList.add("correct");
        yanlislar.push({
            soru: suankiSoru.soru,
            verilenCevap: suankiSoru.secenekler[secilenIndex],
            dogruCevap: suankiSoru.secenekler[dogruIndex]
        });
    }

    setTimeout(() => {
        mevcutSoruIndex++;
        if (mevcutSoruIndex < sorular.length) {
            soruyuGoster();
        } else {
            sonucuGoster();
        }
    }, 1200);
}

function sonucuGoster() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    progress.style.width = "100%";

    const resultEmoji = document.getElementById("result-emoji");
    const resultTitle = document.getElementById("result-title");
    const resultScore = document.getElementById("result-score");
    const resultMessage = document.getElementById("result-message");

    resultScore.innerText = `${sorular.length} soruda ${skor} doğru!`;

    if (skor === sorular.length) {
        resultEmoji.innerText = "👑";
        resultTitle.innerText = "Mükemmel Skor!";
        resultMessage.innerText = "10'da 10! Beni gerçekten benden bile iyi tanıyorsun, ödül olarak benden kocaman bir sarılma kazandın ❤️";
    } else if (skor >= 7) {
        resultEmoji.innerText = "🥰";
        resultTitle.innerText = "Gayet İyi!";
        resultMessage.innerText = "Çoğu detayı biliyorsun ama ufak tefek eksikler var, onları da bir tavuk pilav & kola eşliğinde telafi ederiz 😄";
    } else {
        resultEmoji.innerText = "🤨";
        resultTitle.innerText = "Yakalandın!";
        resultMessage.innerText = "Beni biraz daha dikkatli dinlemen gerekiyor sanki! Ceza olarak bana yemek ısmarlıyorsun 🍽️";
    }

    if (yanlislar.length > 0) {
        wrongAnswersBox.style.display = "block";
        let html = "<h3>Yanlış Bildiklerin:</h3>";
        yanlislar.forEach(item => {
            html += `
                <div class="wrong-item">
                    <strong>Soru:</strong> ${item.soru}<br>
                    <span style="color:#dc3545;">Senin cevabın: ${item.verilenCevap}</span><br>
                    <span style="color:#28a745;">Doğrusu: ${item.dogruCevap}</span>
                </div>
            `;
        });
        wrongAnswersBox.innerHTML = html;
    }
}