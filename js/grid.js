const width=25
const height=25
let cells = new Uint8Array(width * height);
const index = (x,y) => x+y*height

function countNeighbors(x,y, cells){
    let neighbors=0
    for(var dx=-1; dx<=1; dx++){
      for(var dy=-1; dy<=1; dy++){
        if(dx==0 && dy==0) continue 
        const nx = (x + dx + width) % width
        const ny = (y + dy + height) % height
        neighbors += cells[nx + ny * height]
      }
    }
    return neighbors
}

function nextGen(){
    generation++
    let cellsSave = cells.slice()
    for(var x=0; x<width; x++){
      for(var y=0; y<height; y++){
        let neighbors=countNeighbors(x,y, cellsSave)
        if(x==1&&y==2){
          console.log(neighbors)
        }
        if(neighbors==3 && cellsSave[index(x,y)]==0){
          cells[index(x,y)]=1
          bornCount+=1
        } else if (neighbors>=4 && cellsSave[index(x,y)]==1) {
          cells[index(x,y)]=0
          deadCount+=1
        } else if(neighbors<=1 && cellsSave[index(x,y)]==1){
          cells[index(x,y)]=0
          deadCount+=1

        }
  
      }
    }
    draw()
    updateStats()
}
