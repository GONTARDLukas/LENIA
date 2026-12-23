const canvas = document.getElementById("c")
const ctx = canvas.getContext("2d");

const cellSize= canvas.width / width



function drawCell(x, y){
    let cellValue = cells[x+y*(height)]
    let cellColor=getColor(cellValue)

    ctx.fillStyle="rgb("+cellColor[0]+","+cellColor[1]+","+cellColor[2]+")"

    ctx.fillRect(x*cellSize,y*cellSize,cellSize,cellSize)
}

function draw() {
  
    ctx.clearRect(0,0,width*cellSize,height*cellSize)
    ctx.fillStyle="black"
    ctx.fillRect(0,0,width*cellSize,height*cellSize)
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){
        if(cells[x+y*(height)]>0){
          drawCell(x,y)
        }
      }
    }
  }