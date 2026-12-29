
function unlock() {
    let password = document.getElementById("pin").value;

    if (password.toUpperCase() === "AILEY") {
        document.querySelector(".login-box").style.display = "none";
        document.getElementById("welcome").style.display = "block";
    } else {
        document.getElementById("message").innerHTML =
            "Wrong password! Try again 💗";
    }
}

function showGifts() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("gifts").style.display = "block";
}

function openGift(number) {
    document.getElementById("gifts").style.display = "none";

    if (number === 1) {
        document.getElementById("gallery").style.display = "block";
    } else if (number === 2) {
        document.getElementById("letters").style.display = "block";
    }
}

function openLetter(number) {
    if (number === 1) {
        document.getElementById("letter-content").innerHTML = `

        <div class="story-text">

            <p>Namma story epdina... 🥹❤️</p>

            <p>First unakku naan yaarune theriyathu, enakkum unna yaarune theriyathu. Total strangers, right? 😂🤣</p>

            <p>First year-la oru naal Chemistry lab exam-la unakku oru vishayam theriyala. Appo naan unakku solli kuduthen. Andha time-la dhaan first time namma pesinom. Actually, naan vandhu unna pesala... neethaan en kitta vandhu pesuna. 😏😂</p>

            <p>Adhukku apram innoru naal vera oru exam-la namma pesunom. Appo nee en name, ooru ellam ketta. Naanum unna pathi ketten. Appadi dhaan namma rendu perum konjam konjama therinjikittom. ❤️</p>

            <p>Apram oru naal enakku un help thevaipattuchu. Namma class-la naan yaar kittayum pesama iruppen, especially boys kitta. But unkitta mattum already pesirundhen. 😅</p>

            <p>Romba yosichittu irundhappo Ibrahim kitta kekkalamnu thonuchu. But bayam, confusion ellam irundhuchu. Finally, unakku message pannen. Neeyum enakku help panna. And that's how our conversations started. 🥹💗</p>

            <p>Konja naal pona apram exams vandhuchu. Appothaan unakku notes ellam share panna aarambichen. Andha time-la enakku oru nalla friend venum nu mattum dhaan thonuchu. ❤️</p>

            <p>Eppovume naan dhaan unakku first message pannuven. Nee message panna maata. Unakku ego konjam jaasthi la! 😂🙄 En message-ah late-ah dhaan paappa. But naan appadi illa, un message vandha seekirame paathuduven. 🤭🤣</p>

            <p>Apram semester leave vandhuchu. Appothaan namma romba nalla pesinom. Nee un stories ellam enkitta share panna, naanum en stories un kitta share pannen. Eppadiyo strangers-ah irundha namma best friends maariye aayitom. 🥰❤️</p>

            <p>Semester leave mudinju college thirumbi vandhom. Appo nee un birthday-ku treat kudutha. First time un bike-la ponen! 🥹🏍️ Apram saaptu vandhom. Neraya places suthinom, veliya poi saaptom. So many memories! 🤭💗</p>

            <p>Oru naal movie paakka ponen. Appothaan first time en mela nee saanjikitta. Andha naal rendu perum nalla time spend pannom.apro finally atha nall night ride,una tight ah pidichikiden, apotha atha nall enoda iban ah neee marunaa.epovomey en kooda irupala ketan ipovom sluven iban naa epovomey un kooda irupen la 🥹❤️</p>

            <p>Our first hug, our first kiss... ellame enakku romba special. 🫂💋 Andha moments-ah naan eppovume marakka maaten. No matter how much time passes, those memories will always stay close to my heart. 🥹❤️</p>

            <p>Unkitta enakku romba pudichadhe nee enna paathukkura vidhavum, nee en mela kaattura care-um dhaan. I really love the way you care for me, Iban. 🥺❤️</p>

            <p>Namma sandai poduradhukku mattum panjame illa! 😂🤣 Neraya vaati naan loosu maari edhavadhu panniruppen. Outing porathu, veliya suthurathu, chinna chinna vishayathukku sandai podurathu nu namma days pogum. But evlo sandai pottaalum, konja nerathula rendu perum thirumba pesiduvom. Adhu dhaan namma! 😂❤️</p>

            <p>Aana nee konjam thimiru dhaan, theriyuma? 😏😂 Chinna chinna vishayathukkellam sandai poduvom. Love sollurathukku munnadiye same colour dress kooda potturukkom. Idhellam nenacha sirippa varudhu! 🤣🤭💕</p>

            <p>Ippadiye namma story poitu irukku. Ippo adikkadi rendu perum sandai pottukkurom. But whatever happens, eppadiyaavadhu un kaiya pudippen la babe? 🥹❤️</p>

            <h3>Always love you, Iban babe! ❤️🫶🏻😘</h3>

        </div>
        `;
    }
}

function backToGifts() {
    document.getElementById("gallery").style.display = "none";
    document.getElementById("letters").style.display = "none";
    document.getElementById("game").style.display = "none";

    document.getElementById("gifts").style.display = "block";
}

function openGame() {
    document.getElementById("gifts").style.display = "none";
    document.getElementById("game").style.display = "block";
}

let currentQuestion = 0;
let answers = [];

const questions = [
    "What was the date I first messaged you? 💌",
    "After we became a couple, where did we go for the first time? 🥰",
    "When we confessed our love, what colour dress was I wearing? 👗"
];

const correctAnswers = [
    "november 3",
    "ramanputhur",
    "green"
];

function startGame() {
    currentQuestion = 0;
    answers = [];
    showQuestion();
}

function showQuestion() {
    let content = document.getElementById("game-content");

    content.innerHTML = `
        <h2>Question ${currentQuestion + 1} of 3 💗</h2>
        <p>${questions[currentQuestion]}</p>

        <input type="text" id="answer"
        placeholder="Type your answer here...">

        <button onclick="nextQuestion()">Next ❤️</button>
    `;
}

function nextQuestion() {
    let answer = document.getElementById("answer").value.trim().toLowerCase();

    if (answer === correctAnswers[currentQuestion]) {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            finishGame();
        }
    } else {
        alert("Aiyooo! 😂 Idhu kooda therla? Enna babe nee! 🙄❤️ Try again!");
    }
}

function finishGame() {
    document.getElementById("game-content").innerHTML = `
        <div class="heart">💗</div>

        <h2>Game Completed! 🥳❤️</h2>

        <p>
            Yayyy! You completed our Love Challenge! 🥹
            <br><br>
            You've unlocked your final birthday gift! 🎁
            <br><br>
            💋 Unlimited Kisses
            <br>
            🫂 Unlimited Hugs
            <br><br>
            Lifetime offer! No expiry date! 😂❤️
            <br><br>
            Come and collect your gifts from me, Iban! 😘
            <br><br>
            Love you forever, my loosu! 🥹❤️
        </p>

        <div class="kiss-animation">
            <span>💋</span>
            <span>😘</span>
            <span>💗</span>
            <span>🫂</span>
            <span>💋</span>
            <span>💕</span>
            <span>😘</span>
            <span>💋</span>
            <span>❤️</span>
            <span>🫂</span>
            <span>😘</span>
            <span>💗</span>
        </div>

        <h2 class="kiss-title">Sending You Unlimited Kisses! 😘</h2>
        <p class="kiss-text">One kiss is never enough for my Iban! 💋❤️</p>

        <button onclick="showFinalWish()">
            Read My Birthday Wish 💌
        </button>
    `;
}

function showFinalWish() {
    document.getElementById("game").style.display = "none";
    document.getElementById("final-wish").style.display = "block";

    window.scrollTo(0, 0);
}
