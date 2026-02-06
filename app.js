 // Register service worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
      .then(() => console.log("SW Registered"))
      .catch(err => console.error(err));
  }




const tiles=document.querySelectorAll(".tile");
const player_X="X";
const player_O="O";
let turn=player_X;

const baordState= Array(tiles.length);
baordState.fill(null);

//elements//
const strike=document.getElementById("strike");
const gameOverArea=document.getElementById("game-over-area");
const gameOverText=document.getElementById("game-over-text");
const playAgain=document.getElementById('play-again');

playAgain.addEventListener('click', startNewGame);

const gameOverSound= new Audio('sounds/game-over-deep-male-voice-clip-352695.mp3');
const clickSound=new Audio('sounds/Apple Pay Sound (2).mp3');



tiles.forEach((tile)=> tile.addEventListener('click', tileClick));

function setHoverText(){
    // remove all hover text//
    tiles.forEach(tile=>{
        tile.classList.remove("x-hover");
        tile.classList.remove("o-hover");
    })
    const hoverClass=`${turn.toLowerCase()}-hover`;

    tiles.forEach(tile =>{
        if(tile.innerText == ""){
            tile.classList.add(hoverClass);
        }
    })
}

setHoverText();

function tileClick(event){
    if(gameOverArea.classList.contains('visible')){
        return;
    }
    const tile=event.target;
    const tileNumber=tile.dataset.index;
    if(tile.innerText != ""){
        return;
    }
    if(turn === player_X){
        tile.innerText=player_X;
        baordState[tileNumber-1]=player_X;
        turn=player_O;    
    }
    else{
         tile.innerText=player_O;
        baordState[tileNumber-1]=player_O;
        turn=player_X;    
    }
    clickSound.play();
    setHoverText();
    checkWinner();
}


function checkWinner(){
    //check for a winner//
    for(const winningCombination of winningCombinations){
        //object Destructuring//
        const {combo,strikeClass}=winningCombination;
        const tileValue1=baordState[combo[0]-1]
        const tileValue2=baordState[combo[1]-1]
        const tileValue3=baordState[combo[2]-1]

        if(tileValue1 != null && tileValue1 === tileValue2 && tileValue1 === tileValue3){
            strike.classList.add(strikeClass)
            gameOverScreen(tileValue1);
            return;
        }
    }
    //check for a draw//
    const allTileFilledIn=baordState.every((tile) => tile != null);
    if(allTileFilledIn){
        gameOverScreen(null)
    }

}
function gameOverScreen(winnerText){
    let text="Draw!";
    if(winnerText != null){
        text= ` Winner is ${winnerText}!`;
    }
    gameOverArea.className = "visible";
    gameOverText.innerText=text;
    gameOverSound.play();
}
function startNewGame(){
    strike.className="strike";
    gameOverArea.className="hidden";
    baordState.fill(null);
    tiles.forEach(tile => (tile.innerText = ""));
    turn = player_X;
    setHoverText();
}

const winningCombinations=[
    //row//
    {combo:[1,2,3], strikeClass:'strike-row-1'},
    {combo:[4,5,6], strikeClass:'strike-row-2'},
    {combo:[7,8,9], strikeClass:'strike-row-3'},
    //column//
    {combo:[1,4,7], strikeClass:'strike-column-1'},
    {combo:[2,5,8], strikeClass:'strike-column-2'},
    {combo:[3,6,9], strikeClass:'strike-column-3'},
    //diagonals//
    {combo:[1,5,9], strikeClass:'strike-diagonal-1'},
    {combo:[3,5,7], strikeClass:'strike-diagonal-2'},
]





// ------------------ TOGGLE MENU ------------------
const toggle = document.getElementById("menu-toggle");
const sideMenu = document.getElementById("side-menu");
const installBtnMenu = document.getElementById("install-btn");

toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    sideMenu.classList.toggle("show");
});

// ------------------ PWA INSTALL BUTTON ------------------
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // Show install button inside menu
    installBtnMenu.style.display = "block";
});

installBtnMenu.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;

    deferredPrompt = null;
    sideMenu.classList.remove("show");
});
