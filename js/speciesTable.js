const liste = document.querySelector(".cells .list")


function drawPreview(canvas, shape) {
    const h = shape.length
    const w = shape[0].length
    canvas.width = canvas.height = Math.max(w, h)   // carré : pas de déformation
    const g = canvas.getContext("2d")
    // pour centrer l'espèce 
    const left = Math.floor((canvas.width - w) / 2)
    const top = Math.floor((canvas.height - h) / 2) 
    g.fillRect(0,0,canvas.width,canvas.height)
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
                let color=getColor(shape[y][x])
                g.fillStyle = `rgb(${color[0]},${color[1]},${color[2]})`
            

            g.fillRect(left + x, top + y, 1, 1)
        }
    }
}

for(var i=0; i<SPECIES.length; i++){
    const s = SPECIES[i]
    const cellPreview = document.createElement("div")
    cellPreview.classList.add("cellPreview")
    if(i==0){
        cellPreview.classList.add("active")
    }
    cellPreview.addEventListener("click", ()=>{
        species = s
        R = Number(s.R)
        kernel.length = 0
        total = loadWeights(R)
        mu = s.mu
        sigma = s.sigma

        showValues()  // affiches les valeurs réelles de R, mu et sigma sur les statistiques
        document.querySelectorAll(".cellPreview").forEach(el => el.classList.remove("active"))
        cellPreview.classList.add("active")
    })
    const cellInfo = document.createElement("div")
    cellInfo.classList.add("cellInfo")

    const lines = [
        s.name,
        `${s.info.mouvement}, vitesse : ${s.info.vitesse}`,
        `${s.info.largeur} × ${s.info.hauteur}, masse : ${s.info.masse}`
    ]
    for (let i=0; i<lines.length; i++) {
        const p = document.createElement("p")
        text=lines[i]
        if(i==0){
            p.classList.add("subsubtitle")
        }
        p.textContent = text
        cellInfo.append(p)
    }

    const preview = document.createElement("canvas")
    drawPreview(preview, s.cells)
    preview.style.width="100px"
    preview.style.height="100px"

    cellPreview.append(preview)
    cellPreview.append(cellInfo)

    liste.append(cellPreview)
}