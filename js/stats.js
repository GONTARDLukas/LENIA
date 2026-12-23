
let generation = 0
let bornCount = 0   
let deadCount = 0   

function updateStats() {
    genCounterEl.textContent      = stats.generation
    cellCounterEl.textContent     = stats.alive
    deadCellCounterEl.textContent = stats.dead
    bornCellCounterEl.textContent = stats.born
}

const stats = {
    get generation() { return generation },
    get alive()      { return cells.filter(v => v > 0).length },
    get dead()       { return deadCount },
    get born()       { return bornCount }
  }