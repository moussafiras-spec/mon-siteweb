var quizData = [
    {question:"Quelles sont les couleurs primaires ?", a:"Rouge", b:"Bleu", c:"Vert", d:"Jaune", correct:["a","b","d"], multiple:true},
    {question:"Langages web ?", a:"HTML", b:"CSS", c:"JavaScript", d:"Python", correct:["a","b","c"], multiple:true},
    {question:"Quels nombres sont pairs ?", a:"1", b:"2", c:"3", d:"4", correct:["b","d"], multiple:true},
    {question:"Capitale de la France ?", a:"Paris", b:"Lyon", c:"Marseille", d:"Nice", correct:["a"], multiple:false},
    {question:"Résultat de 2+2 ?", a:"3", b:"4", c:"5", d:"22", correct:["b"], multiple:false},
    {question:"Animaux mammifères ?", a:"Chien", b:"Crocodile", c:"Chat", d:"Poisson", correct:["a","c"], multiple:true},
    {question:"Langage C ?", a:"Python", b:"C", c:"Java", d:"HTML", correct:["b"], multiple:false},
    {question:"Planètes du système solaire ?", a:"Terre", b:"Mars", c:"Pluton", d:"Lune", correct:["a","b"], multiple:true},
    {question:"Résultat 5*6 ?", a:"30", b:"11", c:"56", d:"60", correct:["a"], multiple:false},
    {question:"Langages utilisés pour les applis mobiles ?", a:"Java", b:"Swift", c:"Python", d:"HTML", correct:["a","b"], multiple:true},
    {question:"Couleur du ciel ?", a:"Rouge", b:"Bleu", c:"Vert", d:"Jaune", correct:["b"], multiple:false},
    {question:"Les fruits ?", a:"Pomme", b:"Tomate", c:"Carotte", d:"Banane", correct:["a","b","d"], multiple:true},
    {question:"Résultat de 10-3 ?", a:"6", b:"7", c:"8", d:"9", correct:["b"], multiple:false},
    {question:"Langages backend ?", a:"PHP", b:"JavaScript", c:"Python", d:"HTML", correct:["a","c"], multiple:true},
    {question:"Capitale de l'Allemagne ?", a:"Berlin", b:"Munich", c:"Hambourg", d:"Frankfurt", correct:["a"], multiple:false}
];

var currentQuiz = 0;
var score = 0;
var timerEl = document.getElementById("time");
var questionEl = document.getElementById("question");
var submitBtn = document.getElementById("submit-btn");

var answerInputs = {
    a: document.getElementById("a"),
    b: document.getElementById("b"),
    c: document.getElementById("c"),
    d: document.getElementById("d")
};

var answerLabels = {
    a: document.getElementById("label-a"),
    b: document.getElementById("label-b"),
    c: document.getElementById("label-c"),
    d: document.getElementById("label-d")
};

var countdown;
var timeLeft = 30;

function startTimer() {
    timeLeft = 30;
    timerEl.innerText = timeLeft;
    clearInterval(countdown);
    countdown = setInterval(function(){
        timeLeft--;
        timerEl.innerText = timeLeft;
        if(timeLeft <= 0){
            clearInterval(countdown);
            submitAnswer();
        }
    },1000);
}

function loadQuiz() {
    var q = quizData[currentQuiz];
    questionEl.innerText = q.question;
    answerLabels.a.innerText = q.a;
    answerLabels.b.innerText = q.b;
    answerLabels.c.innerText = q.c;
    answerLabels.d.innerText = q.d;

    answerInputs.a.checked = false;
    answerInputs.b.checked = false;
    answerInputs.c.checked = false;
    answerInputs.d.checked = false;

    for(var key in answerInputs){
        answerInputs[key].type = q.multiple ? "checkbox" : "radio";
        answerInputs[key].name = q.multiple ? key : "answer";
    }

    startTimer();
}

function submitAnswer() {
    var selected = [];
    for(var key in answerInputs){
        if(answerInputs[key].checked){
            selected.push(key);
        }
    }

    if(selected.length === 0){
        window.alert("Vous n'avez rien sélectionné !");
    }

    var correctAnswers = quizData[currentQuiz].correct;
    var isCorrect = selected.length === correctAnswers.length && selected.every(function(v){ return correctAnswers.indexOf(v) !== -1; });

    if(isCorrect) score++;

    currentQuiz++;
    if(currentQuiz < quizData.length){
        loadQuiz();
    } else {
        window.alert("Quiz terminé ! Votre score : "+score+"/"+quizData.length);
        currentQuiz = 0;
        score = 0;
        loadQuiz();
    }
}

submitBtn.onclick = submitAnswer;

loadQuiz();
