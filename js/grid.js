// nombre de cellules en largeur et en longueur
const width=100
const height=100
// grille pour les cellules 
let cells = new Float32Array(width * height);
const index = (x,y) => x+y*height

let R = 13 // taille de "l'anneau" pour la détection voisinage
const kernel = [] // tableau des poids
total=0 // poids totaux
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
total = loadWeights(R)
function evolution(x, y, cells) {
  let sum = 0
  for (const [dx, dy, w] of kernel) {
    const nx = (x + dx + width) % width
    const ny = (y + dy + height) % height
    sum += w * cells[index(nx, ny)]    // poids × valeur de la voisine
  }
  const u = sum / total               // remplace neighbors / 8
  return Math.min(1, Math.max(0, cells[index(x, y)] + dt * growth(u)))
}
function nextGen(){
    generation++
    let cellsSave = cells.slice()
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){
        cells[index(x,y)]=evolution(x,y, cellsSave)
  
      }
    }
    draw()
    updateStats()
}
