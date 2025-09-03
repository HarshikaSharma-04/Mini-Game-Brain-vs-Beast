const monsterSound=new Audio('/assets/monster.mp3');
const manSound=new Audio('/assets/run.mp3')
const winSound=new Audio('/assets/winSound.wav')
const startGame=new Audio('/assets/start.mp3')
const overGame=new Audio('/assets/over.mp3')
const death=new Audio('/assets/lost.mp3')
const lostlive=new Audio('/assets/lostlive.mp3')
const man=document.querySelector('.man')
const gamePath=document.querySelector('.game-path')
const monster=document.querySelector('.monster')
const quiz=document.querySelector('.question')
const greenbtn=document.querySelector('.green')
const redbtn=document.querySelector('.red')
const scoreDisplay=document.querySelector('#score')
const finalScore=document.querySelector('#final-score')
const lives=document.querySelector('#lives')
const newGame=document.querySelector('.new-game')

greenbtn.disabled=true;
redbtn.disabled=true;

let correctAns=null;
let score=0;
let indx=0;
let chances=3;
let questions=[];
let manSpeed=2;
let monsterSpeed=3;
let monsterPosition=10;
let manPosition=100;
let soundInterval;
let level;
document.querySelectorAll('input[name="difficulty"]').forEach(rbtn => {
  rbtn.addEventListener("change", (e) => {
    level = parseInt(e.target.value);
    setLevel(level);
  });
});
manSound.loop=true;
manSound.volume=1;
monsterSound.volume=0.2;
//Start
const start = document.querySelector(".start");
  start.addEventListener("click", () => {
    greenbtn.disabled=false;
    redbtn.disabled=false;
    gamePath.classList.add("move");
    man.classList.add("run");
    startGame.play();
    manSound.play();
    soundInterval=setInterval(() => {
    monsterSound.play();
    setTimeout(() => {
    monsterSound.pause();
    monsterSound.currentTime = 0;
   }, 2000);
   }, 6000);

    monster.classList.add("attack")
    start.classList.add("active");
    loadQuestions();
  });
  //Stop
const stop=document.querySelector(".stop");
  stop.addEventListener("click", () => {
    gamePath.classList.remove("move")
    man.classList.remove("run")
    monster.classList.remove("attack")
    start.classList.remove("active")
    stop.classList.add("active");
    manSound.pause();
    monsterSound.pause();
    clearInterval(soundInterval);
    // console.log("hello");
  });

  function setLevel(l) {
  level = l;
  if(level === 1) {
    chances = 3;
    manSpeed = 2;
    monsterSpeed = 3;
  } 
  else if(level === 2) {
    chances = 2;
    manSpeed = 1.5;
    monsterSpeed = 2.5;
  } 
  else if(level === 3) {
    chances = 1;
    manSpeed = 1;
    monsterSpeed = 2;
  }

  lives.textContent = `Lives: ${chances}`;
  quiz.textContent = `Level ${level} - Get Ready!`;
}

async function loadQuestions(){
       try{
        let difficulty = level === 1 ? "easy" : level === 2 ? "medium" : "hard";
        let res=await fetch(`https://opentdb.com/api.php?amount=20&difficulty=${difficulty}&type=boolean`);
        let data=await res.json();
        questions=data.results;
       }
       catch(err){
        quiz.textContent = "Error loading questions.Try again!";
       }
      loadQuiz(); 
}

function loadQuiz(){
  if(indx<questions.length){
    showQuiz(questions[indx]);
  }
  else{
    endQuiz();
  }
   
}

function showQuiz(que){
    let parser = new DOMParser();
    let decodedQ = parser.parseFromString(que.question, "text/html").body.textContent;
    quiz.textContent=decodedQ;
    correctAns=que.correct_answer==="True"; //returns boolean true/false
}

greenbtn.addEventListener("click",()=>check(true));
redbtn.addEventListener("click",()=>check(false));
newGame.addEventListener("click",()=>newGameFn())

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    console.log(event.key)
    check(false); 
  } else if (event.key === "ArrowLeft") {
    check(true); 
  }
});

function endQuiz() {
  monsterSound.volume=1;
  quiz.textContent = "Game Over!";
  overGame.play();
  scoreDisplay.textContent=`Score : 0`;
  finalScore.style.display="flex";
  finalScore.textContent=`Final Score: ${score}`;
  monsterSound.pause();
  gamePath.classList.remove("move");
  man.classList.remove("run");
  monster.classList.remove("attack");
  manSpeed=2;
  monsterSpeed=3;
  monsterPosition=10;
  manPosition=100; 
  manSound.pause();
  clearInterval(soundInterval);
  manSound.currentTime=0;
}
function checkLost(){
        if(chances<=0){
            death.play();
            monster.style.bottom=manPosition+"px";
            man.classList.remove("run");
            endQuiz();
            return;
        }else{
             scoreDisplay.textContent=`Score : ${score}`;
             loadQuiz();
        }
    }
function check(userChoice){
    if(userChoice===correctAns){
        score++;
        indx++;
        scoreDisplay.textContent=`Score : ${score}`;
        manSpeed=Math.max(0.5,manSpeed-0.3)
        man.style.animationDuration=`${manSpeed}s`;
        manPosition+=20;
        man.style.bottom=manPosition+"px";
        winSound.play();
        loadQuiz();
    }
    else{
        console.log("wrong");
        if(score>0){
          score--;
        }
        if(chances>0){
          chances--;
          lostlive.play();
        }
        lives.textContent=`Lives: ${chances}`;

        indx++;
        monsterSpeed=Math.max(0.8,monsterSpeed-0.3);
        monster.style.animationDuration=`${monsterSpeed}s`;
        monsterPosition+=30;
        monster.style.bottom=monsterPosition+"px";
        checkLost();
    }
}
function newGameFn(){
  score = 0;
  indx = 0;
  chances = 3;
  manSpeed=2;
  monsterSpeed=3;
  monsterPosition=10;
  manPosition=100;

  man.style.bottom=manPosition+"px";
  monster.style.bottom=monsterPosition+"px";

  man.style.animationDuration=`${manSpeed}s`
  monster.style.animationDuration=`${monsterSpeed}s`;

  scoreDisplay.textContent=`Score : ${score}`;
  gamePath.classList.remove("move");
  man.classList.remove("run");
  monster.classList.remove("attack");
  quiz.textContent = "Start to play";
  start.classList.remove("active");

  greenbtn.disabled=true;
  redbtn.disabled=true;
  finalScore.style.display="none";
  manSound.pause();
  
  manSound.currentTime=0;
  clearInterval(soundInterval);
}













