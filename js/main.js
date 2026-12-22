const cellCounterTxt = document.getElementById("cellCounter")
const canvas = document.getElementById("c")

const placeOrbiumBtn =document.getElementById("placeOrbium")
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
let mu = 0.15
let sigma = 0.017
let dt = 0.1
let placeOrbiumActivate=false
const growth = u => 2 * Math.exp(-((u - mu) ** 2) / (2 * sigma ** 2)) - 1

function updateStats() {
    genCounterEl.textContent      = stats.generation
    cellCounterEl.textContent     = stats.alive
    deadCellCounterEl.textContent = stats.dead
    bornCellCounterEl.textContent = stats.born
}
placeOrbiumBtn.addEventListener("click", () => {
  if(placeOrbiumActivate){
    placeOrbiumActivate=false;
    placeOrbiumBtn.classList.remove("active")
  } else {
    placeOrbiumActivate=true;
    placeOrbiumBtn.classList.add("active")

  }

})
nextGenBtn.addEventListener("click", nextGen)
randomFillBtn.addEventListener("click", () => {
    cells = new Float32Array(width * height);
    generateCells()
    draw();
});
deleteAllBtn.addEventListener("click", () => {
    cells = new Float32Array(width * height);
    draw();
    generation=0;
    bornCount=0;
    deadCount=0;
    updateStats()

});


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

const cellSize= canvas.width / width
const cellsSave = new Float32Array(width * height);

let onHold=false
let mode=0 // 0 = undefined, 1 = add, 2 = suppr,

function ereasing(){
  mode=2
}
function adding(){
  mode=1
}


canvas.addEventListener("mousedown", (e) => {
  wrappedCords= parseToCord([e.offsetX, e.offsetY])
  wrappedX = wrappedCords[0]
  wrappedY = wrappedCords[1]
  if(placeOrbiumActivate){
    placeOrbiumFromCenter(wrappedX, wrappedY)
  }
  draw()
  console.log(wrappedCords)
})

function parseToCord(cords){
  wrappedX = Math.floor(cords[0]/(canvas.clientWidth)*width)
  wrappedY = Math.floor(cords[1]/(canvas.clientHeight)*height)
  wrappedCords = [wrappedX, wrappedY]
  return wrappedCords;

}
function generateCells(count = 5, size = 26){
  cells.fill(0)
  for (let k = 0; k < count; k++) {
    const cx = Math.floor(Math.random() * width)
    const cy = Math.floor(Math.random() * height)
    for (let dx = 0; dx < size; dx++) {
      for (let dy = 0; dy < size; dy++) {
        const x = (cx + dx) % width
        const y = (cy + dy) % height
        cells[x + y * width] = Math.random()
      }
    }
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



draw()


// affiche les variables dans les curseurs
function showValues() {
  for (const [id, value] of Object.entries({ R, mu, sigma })) {
    document.getElementById(id).value = value
    document.getElementById(id + "Out").textContent = +value.toFixed(3)
  }
}

// curseurs vers variables
document.getElementById("R").addEventListener("input", e => {
  R = Number(e.target.value)
  kernel.length = 0
  total = loadWeights(R)   // seul R demande de reconstruire le kernel
  showValues()
})
document.getElementById("mu").addEventListener("input", e => {
  mu = Number(e.target.value)
  showValues()
})
document.getElementById("sigma").addEventListener("input", e => {
  sigma = Number(e.target.value)
  showValues()
})

showValues()
console.log(canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight, width, height)
const [x, y] = parseToCord([canvas.clientWidth / 2, canvas.clientHeight / 2])   // pixels → cases
placeOrbiumFromCenter(x, y)
draw()