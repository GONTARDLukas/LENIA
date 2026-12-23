const cellCounterTxt = document.getElementById("cellCounter")

const nextGenBtn=document.getElementById("nextGen")
const continuousGenBtn=document.getElementById("continuousGen")
const randomFillBtn=document.getElementById("randomFill")
const deleteAllBtn=document.getElementById("deleteAll")


const genCounterEl      = document.getElementById("genCounter")
const cellCounterEl     = document.getElementById("cellCounter")
const deadCellCounterEl = document.getElementById("deadCellCounter")
const bornCellCounterEl = document.getElementById("bornCellCounter")

// nombre de cellules en largeur et en longueur

let R = 13 // taille de "l'anneau" pour la détection voisinage
let mu = 0.15 // 
let sigma = 0.017
let dt = 0.1
let timer = null

const cellsSave = new Float32Array(width * height);


function initListener(){
  nextGenBtn.addEventListener("click", nextGen)

  // Remplir aléatoirement
  randomFillBtn.addEventListener("click", () => {
    cells = new Float32Array(width * height);
    generateCells()
    draw()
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
    placeSpeciesFromCenter(wrappedX, wrappedY)
    
    draw()
    console.log(wrappedCords)
  })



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
}

function init(){
  initListener()

  total = loadWeights(R)

  showValues()
  const [x, y] = parseToCord([canvas.clientWidth / 2, canvas.clientHeight / 2])   // pixels → cases
  placeSpeciesFromCenter(x, y)
  draw()
}




init()