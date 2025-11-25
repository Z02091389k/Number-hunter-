// ------------------------
// ·Ì”  «⁄œ«œ ‰„Ê‰Â
// ------------------------
const numbers = [
    { value: 5, type: "integer" },
    { value: -12, type: "integer" },
    { value: 3.5, type: "rational" },
    { value: 7/4, type: "rational" },
    { value: Math.sqrt(2), type: "irrational" },
    { value: Math.PI, type: "irrational" },
    { value: 0, type: "integer" },
];

// ------------------------
let score = 0;
let currentIndex = 0;
let startTime = 0;
let timerInterval;

// ------------------------
function startTimer() {
    let time = 10;
    document.getElementById("timer").innerHTML = "? “„«‰ »«ﬁÌù„«‰œÂ: " + time;

    timerInterval = setInterval(() => {
        time--;
        document.getElementById("timer").innerHTML = "? “„«‰ »«ﬁÌù„«‰œÂ: " + time;

        if (time === 0) {
            clearInterval(timerInterval);
            feedback("? “„«‰  „«„ ‘œ! «„ Ì«“ «Ì‰ „—Õ·Â ’›— ‘œ.", "red");
            document.getElementById("next-btn").style.display = "block";
        }

    }, 1000);
}

// ------------------------
function loadNumber() {
    const num = numbers[currentIndex].value;
    document.getElementById("number-display").innerHTML = "?? ⁄œœ: " + num;
    document.getElementById("feedback").innerHTML = "";
    document.getElementById("next-btn").style.display = "none";

    startTime = Date.now();
    startTimer();
}

// ------------------------
// ”Ì” „ ÂÊ‘ „’‰Ê⁄Ì ¬„Ê“‘Ì
// ------------------------
function selectCategory(chosenType) {
    clearInterval(timerInterval);

    const correctType = numbers[currentIndex].type;

    if (chosenType === correctType) {
        let reactionTime = (Date.now() - startTime) / 1000;
        let gainedScore = Math.max(1, Math.round(10 - reactionTime));

        score += gainedScore;

        feedback("?? ’ÕÌÕ! «„ Ì«“ «Ì‰ „—Õ·Â: " + gainedScore, "green");
    } 
    else {
        //  Ê÷ÌÕ ÂÊ‘„‰œ
        let message = "";

        if (chosenType === "irrational" && correctType === "integer")
            message = "? «Ì‰ ⁄œœ ’ÕÌÕ «”  çÊ‰ »œÊ‰ Ã“¡ «⁄‘«—Ì «”  Ê ê‰ê ‰Ì” .";

        if (chosenType === "irrational" && correctType === "rational")
            message = "? «Ì‰ ⁄œœ êÊÌ«”  çÊ‰ „Ìù Ê«‰ ¬‰ —« »Â ’Ê—  ò”— ‰Ê‘ .";

        if (chosenType === "rational" && correctType === "irrational")
            message = "? «Ì‰ ⁄œœ ê‰ê «”  çÊ‰ ‰„Ìù Ê«‰ ¬‰ —« »Â ’Ê—  ‰”»  œÊ ⁄œœ ‰Ê‘ .";

        if (chosenType === "integer" && correctType === "rational")
            message = "? «Ì‰ ⁄œœ ’ÕÌÕ ‰Ì”  çÊ‰ œ«—«Ì Ã“¡ «⁄‘«—Ì «” .";

        feedback(message, "red");
    }

    document.getElementById("score").innerHTML = "?? «„ Ì«“ ò·: " + score;
    document.getElementById("next-btn").style.display = "block";
}

// ------------------------
function feedback(text, color) {
    const fb = document.getElementById("feedback");
    fb.style.color = color;
    fb.innerHTML = text;
}

// ------------------------
function nextNumber() {
    currentIndex++;

    if (currentIndex >= numbers.length) {
        document.getElementById("number-display").innerHTML = "?? »«“Ì  „«„ ‘œ!";
        document.getElementById("feedback").innerHTML = "«„ Ì«“ ‰Â«ÌÌ ‘„«: " + score;
        document.getElementById("timer").innerHTML = "";
        return;
    }
    loadNumber();
}

// ------------------------
window.onload = loadNumber;
