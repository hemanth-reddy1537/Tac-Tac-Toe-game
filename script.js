let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let msg=document.querySelector(".msg ");
let won=document.querySelector(".won");
let newGame=document.querySelector(".new-game");
let play=document.querySelector(".turn span");
let rulesShow=document.querySelector("#rulesShow");
let rules=document.querySelector("#rules");
let closeRules=document.querySelector("#closeRules");

let turn=true;

let winningPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        console.log("clicked the button");
        if(turn){
            box.innerText='O';
            play.innerText='X';
            turn=false;
        }
        else{
            
            box.style.color="red";
            box.innerText='X';
            play.innerText='O'
            turn=true;
        }
        box.disabled=true;
        checkPatterns();
    })
});
let resetGame=()=>{
    turn=true;
    for(box of boxes){
        box.disabled=false;
        box.innerText='';

    }
    msg.classList.add('hide');

}
let winnerAnounce=(winner)=>{
    won.innerText=`Winner is player \'${winner}\' `;
    msg.classList.remove('hide');

    for(box of boxes){
        box.disabled=true;
        
    }
};

let checkPatterns=()=>{
    let isDraw=true;
    for (let pattern of winningPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        if(pos1 !="" && pos2 != "" && pos3 != ""){
            if(pos1 == pos2 && pos2 ==pos3){
                console.log("winner",pos1);
                winnerAnounce(pos1);
                return;
            }
        }
        
    }
    boxes.forEach(box => {
        if (box.innerText === "") isDraw = false;
    });
    if (isDraw) {
        won.innerText = "It's a Draw!";
        msg.classList.remove('hide');
    }
};
newGame.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);

rulesShow.addEventListener("click" ,()=>{
    rules.style.display="block";
})
closeRules.addEventListener("click" ,()=>{
    rules.style.display="none"; 
})
