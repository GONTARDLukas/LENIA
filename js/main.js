const cellCounterTxt = document.getElementById("cellCounter")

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
// nombre de cellules en largeur et en longueur

let R = 13 // taille de "l'anneau" pour la détection voisinage
let mu = 0.15 // 
let sigma = 0.017
let dt = 0.1
const stats = {
    get generation() { return generation },
    get alive()      { return cells.filter(v => v > 0).length },
    get dead()       { return deadCount },
    get born()       { return bornCount }
  }

let placeOrbiumActivate=false
const cellsSave = new Float32Array(width * height);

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
// Remplir aléatoirement
randomFillBtn.addEventListener("click", () => {
    cells = new Float32Array(width * height);
    generateCells()
    draw();
});
// Reset
deleteAllBtn.addEventListener("click", () => {
    cells = new Float32Array(width * height);
    draw();
    generation=0;
    bornCount=0;
    deadCount=0;
    updateStats()

});


let timer = null
// Lancer la simulation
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




// détection de click -> ajout d'orbium ?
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
// cordonnées en index de cellules
function parseToCord(cords){
  wrappedX = Math.floor(cords[0]/(canvas.clientWidth)*width)
  wrappedY = Math.floor(cords[1]/(canvas.clientHeight)*height)
  wrappedCords = [wrappedX, wrappedY]
  return wrappedCords;

}
// Génère "count" paquets de "size" cellules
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
  total = loadWeights(R)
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
total = loadWeights(R)

showValues()
const [x, y] = parseToCord([canvas.clientWidth / 2, canvas.clientHeight / 2])   // pixels → cases
placeOrbiumFromCenter(x, y)
draw()
console.log({ R, mu, sigma, total, kernel: kernel.length })