let species = SPECIES[0]

function placeSpecies(cx, cy) {
  const h = species.cells.length
  const w = species.cells[0].length
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      cells[(cx + x) % width + ((cy + y) % height) * width] = species.cells[y][x]
    }
  }
}

function placeSpeciesFromCenter(cx, cy) {
  const h = species.cells.length
  const w = species.cells[0].length
  const left = cx - Math.floor(w / 2)
  const top = cy - Math.floor(h / 2)

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const gx = (left + x + width) % width
      const gy = (top + y + height) % height
      cells[gx + gy * width] = species.cells[y][x]
    }
  }
}