const cellCounterTxt = document.getElementById("cellCounter")
const canvas = document.getElementById("c")

const eraseBtn=document.getElementById("eraseBtn")
const addBtn=document.getElementById("addBtn")
const nextGenBtn=document.getElementById("nextGen")
const continuousGenBtn=document.getElementById("continuousGen")
const randomFillBtn=document.getElementById("randomFill")
const deleteAllBtn=document.getElementById("deleteAll")


const genCounterEl      = document.getElementById("genCounter")
const cellCounterEl     = document.getElementById("cellCounter")
const deadCellCounterEl = document.getElementById("deadCellCounter")
const bornCellCounterEl = document.getElementById("bornCellCounter")

let generation = 0
let bornCount = 0   
let deadCount = 0   
const stats = {
    get generation() { return generation },
    get alive()      { return cells.filter(v => v > 0).length },
    get dead()       { return deadCount },
    get born()       { return bornCount }
  }
function updateStats() {
    genCounterEl.textContent      = stats.generation
    cellCounterEl.textContent     = stats.alive
    deadCellCounterEl.textContent = stats.dead
    bornCellCounterEl.textContent = stats.born
  }

eraseBtn.addEventListener("click", ereasing)
addBtn.addEventListener("click", adding)
nextGenBtn.addEventListener("click", nextGen)
randomFillBtn.addEventListener("click", () => {
    cells = new Uint8Array(width * height);
    generateCells(Math.floor(Math.random()*(width*height/2)))
    draw();
});
deleteAllBtn.addEventListener("click", () => {
    cells = new Uint8Array(width * height);
    draw();
    generation=0;
    bornCount=0;
    deadCount=0;
    updateStats()

});
eraseBtn.addEventListener("click", () => setActive(eraseBtn))
addBtn.addEventListener("click", () => setActive(addBtn))

function setActive(button) {  // Button state
  eraseBtn.classList.remove("active")
  addBtn.classList.remove("active")
  button.classList.add("active")
}
let timer = null

continuousGenBtn.addEventListener("click", () => {
  if (timer === null) {
    timer = setInterval(nextGen, 100)
  } else {
    clearInterval(timer)
    timer = null
  }
  if (timer !== null) {
    continuousGenBtn.classList.add("active")
    continuousGenBtn.innerHTML="Stop"

  } else {
    continuousGenBtn.classList.remove("active")
    continuousGenBtn.innerHTML="Start"

  }
})

const ctx = canvas.getContext("2d");

const cellSize=canvas.width / width
const cellsSave = new Uint8Array(width * height);

let onHold=false
let mode=0 // 0 = undefined, 1 = add, 2 = suppr,

function ereasing(){
  mode=2
}
function adding(){
  mode=1
}

canvas.addEventListener("mouseout", (e) => {
  onHold=false
})
canvas.addEventListener("mousemove", (e) => {
  if(onHold){
    console.log("hold")
    wrappedCords= parseToCord([e.offsetX, e.offsetY])
    wrappedX = wrappedCords[0]
    wrappedY = wrappedCords[1]
    switch(mode){
      case 1:
        updateCell([e.offsetX, e.offsetY])
        break;
      case 2:
        deleteCell([e.offsetX, e.offsetY])
        break;
    }
  }
})
canvas.addEventListener("mouseup", (e) => {
  onHold=false
  console.log("unclick.")

})
canvas.addEventListener("mousedown", (e) => {
  onHold=true
  wrappedCords= parseToCord([e.offsetX, e.offsetY])
  wrappedX = wrappedCords[0]
  wrappedY = wrappedCords[1]
  switch(mode){
    case 1:
      updateCell([e.offsetX, e.offsetY])
      break;
    case 2:
      deleteCell([e.offsetX, e.offsetY])
      break;
  }
  draw()
})

function parseToCord(cords){
  wrappedX = Math.floor(cords[0]/(canvas.clientWidth)*width)
  wrappedY = Math.floor(cords[1]/(canvas.clientHeight)*height)
  wrappedCords = [wrappedX, wrappedY]
  return wrappedCords;

}
function generateCells(amount){
  while(amount!=0){
    x = Math.round(Math.random()*width)
    y = Math.round(Math.random()*height)
    if(cells[x + y*(height)]==0){
      cells[x + y*(height)]=1
      amount-=1
    }
    updateStats()

  }
  
}


function deleteCell(cords){
  wrappedCords = parseToCord(cords)
  wrappedX=wrappedCords[0]
  wrappedY=wrappedCords[1]
  cells[wrappedX+wrappedY*(height)]=0
  draw()  
  updateStats()

}
function updateCell(cords){
  wrappedCords = parseToCord(cords)
  wrappedX=wrappedCords[0]
  wrappedY=wrappedCords[1]
  cells[wrappedX+wrappedY*(height)]=1
  drawCell(wrappedX, wrappedY)
  updateStats()


}



function printBoard(){
  map = ""
  for(var x=0; x<width; x++){
    for(var y=0; y<height; y++){
      map+=cells[index(x,y)]+""
    }
    map+="\n"
  }
  console.log(map)
}



generateCells(5)
drawGrid()
