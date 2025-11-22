let questions=[
    {
        question:"what is js?",
        options:["javascript","jolly script","java structure","none of the above"],
        correct_answer:"javascript"
    },
    {
        question:"what is css?",
        options:["javascript","Cascading style sheet","java structure","none of the above"],
        correct_answer:"Cascading style sheet"
    },
    {
        question:"what is HTML?",
        options:["javascript","jolly script","Hypertext markup language","none of the above"],
        correct_answer:"Hypertext markup language"
    },
    {
        question:"what is js?",
        options:["javascript","jolly script","java structure","none of the above"],
        correct_answer:"javascript"
    }
]
let instructionContainer=document.getElementById("instruction-container");
let questionContainer=document.getElementById("question-container");
let resultContainer=document.getElementById("result-container");
let startBtn=document.getElementById("startBtn");

instructionContainer.style.display="block"
questionContainer.style.display="none";
resultContainer.style.display="none";

startBtn.onclick=function(){
    if(questionCount==question.length){
        
instructionContainer.style.display="block"
questionContainer.style.display="none";
resultContainer.style.display="block";
startBtn.textContent="Reset";
return;
}
instructionContainer.style.display="none"
questionContainer.style.display="block";
resultContainer.style.display="none";
startBtn.textContent="next";
question.textContent=questions[questionContent].question
for(let i=0;i<4;i++){
    options[i].textContent=questions[qusestionContent].options;
}
questionCount++;
}
for(let optin of options){
    option.onclick.backgroundcolor =function(){
        if option.textcontent = questions[questionscount-1].correct-ans
        option.style.backgroundcolor="green";

    }else{
        option.onclick.backgroundcolor ="red";
        for(let i of options){
            if(i.textcontent = questions[questionscount-1].correct-ans);
            i.style.backgroundcolor="green";

        }
    }
    marks--;
}
for(let i of options){
    i.
}
}