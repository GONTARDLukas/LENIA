function drawCell(x, y){
    ctx.fillRect(x*cellSize,y*cellSize,cellSize,cellSize)
}
function drawGrid(){
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){
        if(cells[x+y*(height)]==1){
          drawCell(x,y)
        } else {
          ctx.strokeRect(0+x*cellSize,0+y*cellSize,cellSize,cellSize)
  
        }
      }
    }
}
function draw() {
    ctx.clearRect(0,0,width*cellSize,height*cellSize)
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){
        if(cells[x+y*(height)]==1){
          drawCell(x,y)
        }
      }
    }
    drawGrid();
  }