const canvas = document.getElementById("c")
const ctx = canvas.getContext("2d");
const palette = [
  [10, 10, 40],     // bleu nuit (vide)
  [40, 90, 200],    // bleu
  [40, 200, 160],   // turquoise
  [250, 230, 80],   // jaune (plein)
]
const cellSize= canvas.width / width


function getColor(v) {
  const p = v * (palette.length - 1)
  const i = Math.min(Math.floor(p), palette.length - 2)
  const t = p - i   // position entre les deux couleurs
  return palette[i].map((c, k) => c + (palette[i + 1][k] - c) * t) // récupérer la couleur qui se rapproche + de v entre la palette[i + 1] et la palette palette[i]
}
function drawCell(x, y){
    let cellValue = cells[x+y*(height)]
    let cellColor=getColor(cellValue)

    ctx.fillStyle="rgb("+cellColor[0]+","+cellColor[1]+","+cellColor[2]+")"

    ctx.fillRect(x*cellSize,y*cellSize,cellSize,cellSize)
}

function draw() {
  
    ctx.clearRect(0,0,width*cellSize,height*cellSize)
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){
        if(cells[x+y*(height)]>0){
          drawCell(x,y)
        }
      }
    }
  }