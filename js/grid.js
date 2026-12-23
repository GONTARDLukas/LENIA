
// grille pour les cellules 
const index = (x,y) => x+y*height
const width = 100
const height = 100
let cells = new Float32Array(width * height)

const growth = u => 2 * Math.exp(-((u - mu) ** 2) / (2 * sigma ** 2)) - 1

const kernel = [] // tableau des poids
total=0 // poids totaux
// chargement du poids des voisins
/* 
En fonction de la distance qui sépare une cellule d'une autre, un poids w sera modifié 
*/
function loadWeights(R){
  let total=0
    for(var dx=-R; dx<=R; dx++){
      for(var dy=-R; dy<=R; dy++){
        const r = Math.hypot(dx, dy) / R
        if (r > 0 && r < 1) {
          const w = Math.exp(4 - 1 / (r * (1 - r)))
          kernel.push([dx, dy, w])
          total+=w
        }
      }
    }
    return total
}
// evolution en fonction des voisins de la cellule
function evolution(x, y, cells) {
  let sum = 0
  for (const [dx, dy, w] of kernel) {
    const nx = (x + dx + width) % width
    const ny = (y + dy + height) % height
    sum += w * cells[index(nx, ny)]
  }
  const u = sum / total
  return Math.min(1, Math.max(0, cells[index(x, y)] + dt * growth(u)))
}
// prochaine génération (application des règles "evolution")
function nextGen(){
    generation++
    let cellsSave = cells.slice()
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){

        let nextState = evolution(x,y, cellsSave)
        if(cells[index(x,y)]>0 && nextState==0) deadCount++;
        if(cells[index(x,y)]==0 && nextState>0) bornCount++;
        cells[index(x,y)]=nextState
        
      }
    }
    draw()
    updateStats()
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
