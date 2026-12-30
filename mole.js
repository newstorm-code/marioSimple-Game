let currentMoleImg;
let currentPlantImg;

let score = 0;

let gameOver = false;

window.onload = function(){
    setGame();
};



function setGame() {
    //Gride gripe
    for(let i = 0; i < 9; i++){
        //Section div 
        let title =document.createElement("div");
            title.id = i.toString();
            title.addEventListener("click", selectBox);
            document.getElementById("board").appendChild(title);
    }

    setInterval(setMole , 1000);
    setInterval(setPlant, 1000);
}

function getRandomTile(){
    let num = Math.floor(Math.random() * 9);
    return num.toString();
}

function setMole(){
    if(gameOver){
        return;
    }

    if(currentMoleImg){
        currentMoleImg.innerHTML = "";
    }
    let mole = document.createElement("img");
    mole.src = "./motty-mole.png";
    
    let num = getRandomTile();
    if(currentPlantImg && currentPlantImg.id == num){
        return;
    }
    currentMoleImg = document.getElementById(num);
    currentMoleImg.appendChild(mole);
}

function setPlant(){
    if(gameOver){
        return;
    }

    if(currentPlantImg){
        currentPlantImg.innerHTML = "";
    }

    let Plant = document.createElement("img");
    Plant.src = "./Plant.png";

    let num = getRandomTile();
    if(currentMoleImg && currentMoleImg.id == num){
        return;
    }
    currentPlantImg = document.getElementById(num);
    currentPlantImg.appendChild(Plant);
}

function selectBox(){
     if(gameOver){
        return;
    }

    if(this == currentMoleImg){
        score += 10;
        document.getElementById("score").innerText = score.toString();
    }
    else if(this == currentPlantImg){
        document.getElementById("score").innerText = "Game Over:" + score.toString();
        gameOver = true;
    }
}
