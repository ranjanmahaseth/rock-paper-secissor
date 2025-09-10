let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const getCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx= Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawGame=()=>{
     msg.innerText="Game Was Draw !";
     msg.style.backgroundColor="#081b31";
};

const showWinner=(userWin,userChoices,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You Win ! your ${userChoices} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`You Lose ! ${compChoice} beats your ${userChoices}`;
        msg.style.backgroundColor="red";;
    }
};

const playGame=(userChoices)=>{
    console.log("user Choices",userChoices);
    // generate computer choice.
    const compChoice=getCompChoice();
    console.log("comp choice",compChoice);

    if(userChoices===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoices==="rock"){
            //scissors,paper
            userWin=compChoice==="paper"?false :true;
        }
        else if(userChoices==="paper"){
            //rock,scissors
            userWin=compChoice==="scissors"?false:true;
        }
        else{
            //rock,paper
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoices,compChoice);
    }
};


choices.forEach((choice)=>{
    choice.addEventListener("click", () => {
        const userChoices=choice.getAttribute("id");
        playGame(userChoices);
    });
});

