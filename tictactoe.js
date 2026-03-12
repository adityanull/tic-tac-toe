const cells = document.querySelectorAll('.cell');
const restart = document.getElementById('restart');
const winnerr= document.querySelector('.winner');
const loserr = document.querySelector('.loser');
let playGame = true;
let currentPlayer = 'X';

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    if (!playGame) return;
    if (cell.value !== " ") return;

    cell.value = currentPlayer;

    winnerloser(); 

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  });
});
const winnerfuncX="X..yayyyy"
const loserfuncX="X...oops"
const winnerfuncO="O..yayyyy"
const loserfuncO="O...oops"
function fireCrackers() {
    confetti({
      particleCount: 250,
      spread: 180,
      origin: { y: 0.5 },
    });
  }
  
function winnerloser() {
  for(let i=0;i<=6;i=i+3){
    if(cells[i].value=='X'&&cells[i+1].value=='X'&&cells[i+2].value=='X'){
    playGame = false;
    winnerr.innerHTML=`${winnerfuncX}`;
    loserr.innerHTML=`${loserfuncO}`;
    winnerr.classList.add("popper");
    loserr.classList.add("popper");
    
setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
fireCrackers();
    }
  }

  for(let i=0;i<=2;i++){
    if(cells[i].value=='X'&&cells[i+3].value=='X'&&cells[i+6].value=='X'){
    playGame = false;
    winnerr.innerHTML=`${winnerfuncX}`;
    loserr.innerHTML=`${loserfuncO}`;
    winnerr.classList.add("popper");
    loserr.classList.add("popper");

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
fireCrackers();
    }
  }
  
if(cells[0].value=='X'&&cells[4].value=='X'&&cells[8].value=='X'){
    playGame = false;
    winnerr.innerHTML=`${winnerfuncX}`;
    loserr.innerHTML=`${loserfuncO}`;
    winnerr.classList.add("popper");
    loserr.classList.add("popper");

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
fireCrackers();
}

if(cells[2].value=='X'&&cells[4].value=='X'&&cells[6].value=='X'){
playGame = false;
winnerr.innerHTML=`${winnerfuncX}`;
loserr.innerHTML=`${loserfuncO}`;
winnerr.classList.add("popper");
loserr.classList.add("popper");
fireCrackers();

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
}

for(let i=0;i<=6;i=i+3){
    if(cells[i].value=='O'&&cells[i+1].value=='O'&&cells[i+2].value=='O'){
        playGame = false;
        winnerr.innerHTML=`${winnerfuncO}`;
        loserr.innerHTML=`${loserfuncX}`;
        winnerr.classList.add("popper");
        loserr.classList.add("popper");

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
fireCrackers();
    }
}

for(let i=0;i<=2;i++){
    if(cells[i].value=='O'&&cells[i+3].value=='O'&&cells[i+6].value=='O'){
    playGame = false;
    winnerr.innerHTML=`${winnerfuncO}`;
    loserr.innerHTML=`${loserfuncX}`;
    winnerr.classList.add("popper");
    loserr.classList.add("popper");

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
fireCrackers();
    }
}

if(cells[0].value=='O'&&cells[4].value=='O'&&cells[8].value=='O'){
    playGame = false;
    winnerr.innerHTML=`${winnerfuncO}`;
    loserr.innerHTML=`${loserfuncX}`;
    winnerr.classList.add("popper");
    loserr.classList.add("popper");
    fireCrackers();

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
}

if(cells[2].value=='O'&&cells[4].value=='O'&&cells[6].value=='O'){
playGame = false;
winnerr.innerHTML=`${winnerfuncO}`;
loserr.innerHTML=`${loserfuncX}`;
winnerr.classList.add("popper");
loserr.classList.add("popper");
fireCrackers();

setTimeout(() => {
  winnerr.classList.remove("popper");
  loserr.classList.remove("popper");

}, 600);
}

let draw = [...cells].every(cell => cell.value !== ' ');
if (draw && playGame) {
  alert('Draw!');
  playGame = false;
}
}

function restartt(){
    restart.addEventListener('click',function(){
        cells.forEach(cell => {
            cell.value = " ";
        })
        playGame=true;
        winnerr.innerHTML=" ";
        loserr.innerHTML=" ";
    })
}
restartt();