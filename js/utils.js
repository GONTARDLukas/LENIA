// cordonnées en index de cellules
function parseToCord(cords){
    wrappedX = Math.floor(cords[0]/(canvas.clientWidth)*width)
    wrappedY = Math.floor(cords[1]/(canvas.clientHeight)*height)
    wrappedCords = [wrappedX, wrappedY]
    return wrappedCords;
  
}
// affiche les variables dans les curseurs
function showValues() {
    for (const [id, value] of Object.entries({ R, mu, sigma })) {
      document.getElementById(id).value = value
      document.getElementById(id + "Out").textContent = +value.toFixed(3)
    }
  }


  const palette = [
    [10, 10, 40],     // bleu nuit (vide)
    [40, 90, 200],    // bleu
    [40, 200, 160],   // turquoise
    [250, 230, 80],   // jaune (plein)
  ]
  function getColor(v) {
    const p = v * (palette.length - 1)
    const i = Math.min(Math.floor(p), palette.length - 2)
    const t = p - i   // position entre les deux couleurs
    return palette[i].map((c, k) => c + (palette[i + 1][k] - c) * t) // récupérer la couleur qui se rapproche + de v entre la palette[i + 1] et la palette palette[i]
  }