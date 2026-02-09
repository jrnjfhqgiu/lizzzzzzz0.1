
const board = document.getElementById("board");
const piecesBox = document.getElementById("pieces");
const btn = document.getElementById("next");

let correct = 0;

for(let i=0;i<12;i++){
  const slot = document.createElement("div");
  slot.className="slot";
  slot.dataset.index=i;
  slot.ondragover=e=>e.preventDefault();
  slot.ondrop=drop;
  board.appendChild(slot);

  const p = document.createElement("div");
  p.className="piece";
  p.draggable=true;
  p.dataset.index=i;
  p.style.backgroundPosition=`-${(i%3)*100}px -${Math.floor(i/3)*100}px`;
  p.ondragstart=drag;
  piecesBox.appendChild(p);
}

function drag(e){
  e.dataTransfer.setData("id", e.target.dataset.index);
}

function drop(e){
  const id = e.dataTransfer.getData("id");
  if(e.target.dataset.index === id){
    const piece = document.querySelector(`.piece[data-index='${id}']`);
    e.target.appendChild(piece);
    piece.draggable=false;
    correct++;
    if(correct===12){
      btn.disabled=false;
    }
  }
}
