let mainTitle = document.querySelector("h1")
let subTitle = document.querySelector("h2")
let p1TurnIndicator = document.querySelector("#p1")
let p2TurnIndicator = document.querySelector("#p2")
let main = document.querySelector("main")
let divSelect = document.querySelector("#selectscreen")
let btn_M_players = document.querySelector("#btn1")
let btn_P_IA = document.querySelector("#btn2")
let divModale = document.querySelector(".modale")
let endTitle = document.querySelector("h3")
let btn_Restart = document.querySelector(".restart")
let gameMode = ""
let vsMode = ""
let tabGameContent = [] // Tab 2d de la grille
let flag_YourTurn = true
let flagWin = false
let flag_IA = false // gestion timeOut frauduleux
let tokenShape = "x"

// ------------------- SELECT GAME MODE ---------------------------
btn_M_players.addEventListener("click", function () {
    if (btn_M_players.textContent == "MORPION") { // check btn1.txt pour determiner gameMode || vsMode
        gameMode = "MORPION"
        mainTitle.textContent = gameMode
        subTitle.style.display = "block"
        btn_M_players.textContent = "JOUEUR vs JOUEUR"
        btn_P_IA.textContent = "JOUEUR vs IA"
    }
    else {
        vsMode = "JOUEUR vs JOUEUR"
        subTitle.textContent = vsMode
        divSelect.style.display = "none"
        generateGrid(gameMode)
        coinToss(vsMode)
    }
})

btn_P_IA.addEventListener("click", function () {
    if (btn_M_players.textContent == "MORPION") { // idem pour btn2 avec condition btn1
        gameMode = "PUISSANCE 4"
        mainTitle.textContent = gameMode
        subTitle.style.display = "block"
        btn_M_players.textContent = "JOUEUR vs JOUEUR"
        btn_P_IA.textContent = "JOUEUR vs IA"
        
    }
    else {
        vsMode = "JOUEUR vs IA"
        subTitle.textContent = vsMode
        divSelect.style.display = "none"
        generateGrid(gameMode)
        coinToss(vsMode)
    }
})
// ---------------------------------------------------------------

btn_Restart.addEventListener("click", function () {
    window.location.reload(); // Reload la page si RESTART
})



// ------------------------ GRID GENERATION ----------------------------------
function generateGrid(gridType) {
    let idOffset = 0
    let grid = document.createElement("div")
    grid.setAttribute("class", "grid")
    main.appendChild(grid)
    grid.style.border = "5px solid black"
    // ----------------------- MORPION GRID ------------------
    if (gridType == "MORPION") {
        for (let i = 0; i < 3; i++) { // creation tab 2d Morpion
            tabGameContent.push([])
            for (let j = 0; j < 3; j++) {
                tabGameContent[i].push("")
                let gridCell = document.createElement("div") // creation des cellules de jeu
                gridCell.setAttribute("class", "gridcell")
                gridCell.setAttribute("id", i + j + idOffset) // ajout d'un id chiffré si necessaire 
                grid.appendChild(gridCell)
                gridCell.style.border = "3px solid black"
                gridCell.style.lineHeight = "0" // correction du resize des cellules
                // clickevent
                gridCell.addEventListener("click", function () {
                    if (tabGameContent[i][j] == "" && flagWin == false && flag_IA == false) {
                        vsMode == "JOUEUR vs IA" ? flag_IA = true : flag_IA = false
                        printToken(gridCell, i, j) // imprime jeton sur la cellule cliquée si vide
                    }
                })
            }
            idOffset += 2 // ajustement de l'offset pour id 0 à 8
        }
        grid.style.display = "grid"
        grid.style.gridTemplateColumns = "repeat(3, 1fr)"
    }
    else { //---------------- P4 GRID ----------------------
        for (let i = 0; i < 6; i++) { // creation tab 2d P4
            tabGameContent.push([])
            for (let j = 0; j < 7; j++) {
                tabGameContent[i].push("")
                let gridCell = document.createElement("div")
                gridCell.setAttribute("class", "gridcell")
                gridCell.setAttribute("id", i + j + idOffset)
                grid.appendChild(gridCell)
                gridCell.style.border = "3px solid black"
                gridCell.style.lineHeight = "0"

                // clickevent
                gridCell.addEventListener("click", function () {
                    if (tabGameContent[i][j] == "" && flagWin == false && flag_IA == false) {
                        vsMode == "JOUEUR vs IA" ? flag_IA = true : flag_IA = false
                        printToken(gridCell, i, j)
                    }
                })
            }
            idOffset += 6 // ajustement offset pour id 0 à 41

        }
        grid.style.display = "grid"
        grid.style.gridTemplateColumns = "repeat(7, 60px)" // fixation de la taille CSS responsive
    }
}
// ------------------------------------------------------------------------

// ----------------------------- TOSS -------------------------------------
function coinToss(opponentMode) {
    if (Math.random() <= 0.5) { // lancé de piece pour déterminer qui commence
        flag_YourTurn = true    // tour joueur 1
        p1TurnIndicator.textContent = "JOUEUR 1"
        p1TurnIndicator.style.color = "green"
        if (opponentMode == "JOUEUR vs JOUEUR") {
            p2TurnIndicator.textContent = "JOUEUR 2"
            p2TurnIndicator.style.color = "red"
        }
        else {
            p2TurnIndicator.textContent = "IA"
            p2TurnIndicator.style.color = "red"
        }
    }
    else {
        flag_YourTurn = false // tour joueur 2 / IA
        p1TurnIndicator.textContent = "JOUEUR 1"
        p1TurnIndicator.style.color = "red"
        if (opponentMode == "JOUEUR vs JOUEUR") {
            p2TurnIndicator.textContent = "JOUEUR 2"
            p2TurnIndicator.style.color = "green"
        }
        else {
            p2TurnIndicator.textContent = "IA"
            p2TurnIndicator.style.color = "green"
            iaTurn() // action de l'IA si PvIA && IA commence
        }
    }
}

// ---------------------- PRINT ----------------------------------------------
function printToken(cell, index1, index2) {
    flag_YourTurn == true ? tokenShape = "x" : tokenShape = "o" // selection du jeton en fonction du joueur

    tabGameContent[index1][index2] = tokenShape // implementation dans tab 2d


    gameMode == "MORPION" ? cell.textContent = tokenShape : cell.textContent = "●" // changement de jeton si P4
    flag_YourTurn == true ? cell.style.color = "black" : cell.style.color = "red"


    checkWin(index1, index2) // verification de victoire depuis les coordonnées jouées 

    if (flagWin) {
        setTimeout(() => { // affiche modale apres 2s si partie terminée
            divModale.style.display = "flex"
            endTitle.textContent = flag_YourTurn == true ? p1TurnIndicator.textContent + " GAGNE !" : p2TurnIndicator.textContent + " GAGNE !"
        }, 2000)
    }
    else {
        if (checkDraw() == true) { // affiche modale apres 1s si match nul
            setTimeout(() => {
                divModale.style.display = "flex"
                endTitle.textContent = "MATCH NUL !"
            }, 1000)

        }
        else { // changement de joueur + indicatif coloré
            flag_YourTurn = !flag_YourTurn
            flag_YourTurn == true ? p1TurnIndicator.style.color = "green" : p1TurnIndicator.style.color = "red"
            flag_YourTurn == true ? p2TurnIndicator.style.color = "red" : p2TurnIndicator.style.color = "green"
            if (flag_YourTurn == false && vsMode == "JOUEUR vs IA") {
                iaTurn()
            }
        }
    }

}

// -------------------------------------- CHECK WIN -------------------------------------------------
function checkWin(ind1, ind2) {
    let offset = 0
    let toReach = 0
    toReach = gameMode == "MORPION" ? 3 : 4; // score a atteindre pour gagner
    offset = gameMode == "MORPION" ? 2 : 6 // offset pour id cellule


    if (checkRow(ind1, ind2, offset, toReach) || checkCol(ind1, ind2, offset, toReach) || checkDiag1(ind1, ind2, offset, toReach) || checkDiag2(ind1, ind2, offset, toReach)) {
        flagWin = true  // si une des fonction retourne "true", la partie est terminée
    }

}

// ------------------------ RAW ---------------------------------
function checkRow(ind1, ind2, offset, toReach) {
    let c = ind2
    let score = 0

    // sens gauche / droite
    // compte cellules successives avec le meme jeton (depuis tab 2d)
    while (c < tabGameContent[0].length && tabGameContent[ind1][c] == tokenShape) {
        score++
        document.getElementById(ind1 + c + ind1 * offset).style.backgroundColor = "green" // coloration cellules successives
        c++
    }
    c = ind2 - 1
    // sens droite / gauche
    while (c >= 0 && tabGameContent[ind1][c] == tokenShape) {
        score++
        document.getElementById(ind1 + c + ind1 * offset).style.backgroundColor = "green"

        c--
    }
    if (score >= toReach) {
        return true
    }
    else {
        document.querySelectorAll(".gridcell").forEach(el => el.style.backgroundColor = 'white'); // reset couleurs
        return false
    }

}

// ----------------------- COL -------------------------------
function checkCol(ind1, ind2, offset, toReach) {
    let r = ind1
    let score = 0

    // sens haut / bas
    while (r < tabGameContent.length && tabGameContent[r][ind2] == tokenShape) {
        score++
        document.getElementById(r + ind2 + r * offset).style.backgroundColor = "green"

        r++
    }
    r = ind1 - 1
    // sens bas / haut
    while (r >= 0 && tabGameContent[r][ind2] == tokenShape) {
        score++
        document.getElementById(r + ind2 + r * offset).style.backgroundColor = "green"
        r--
    }

    if (score >= toReach) {
        return true
    }
    else {
        document.querySelectorAll(".gridcell").forEach(el => el.style.backgroundColor = 'white');
        return false
    }
}
// --------------------------- DIAG 1 -------------------------------------------
function checkDiag1(ind1, ind2, offset, toReach) {
    let r = ind1
    let c = ind2
    let score = 0

    // sens gauche / droite + haut / bas
    while (r < tabGameContent.length && c < tabGameContent[0].length && tabGameContent[r][c] == tokenShape) {
        score++
        document.getElementById(r + c + r * offset).style.backgroundColor = "green"
        r++
        c++
    }
    r = ind1 - 1
    c = ind2 - 1
    // sens droite / gauche + bas / haut
    while (r >= 0 && c >= 0 && tabGameContent[r][c] == tokenShape) {
        score++
        document.getElementById(r + c + r * offset).style.backgroundColor = "green"
        r--
        c--
    }

    if (score >= toReach) {
        return true
    }
    else {
        document.querySelectorAll(".gridcell").forEach(el => el.style.backgroundColor = 'white');
        return false
    }

}

// ------------------------- DIAG 2 ------------------------------------
function checkDiag2(ind1, ind2, offset, toReach) {
    let r = ind1
    let c = ind2
    let score = 0

    // sens gauche / droite + bas / haut
    while (r >= 0 && c < tabGameContent[0].length && tabGameContent[r][c] == tokenShape) {
        score++
        document.getElementById(r + c + r * offset).style.backgroundColor = "green"
        r--
        c++
    }
    r = ind1 + 1
    c = ind2 - 1
    // sens droite / gauche + haut / bas
    while (r < tabGameContent.length && c >= 0 && tabGameContent[r][c] == tokenShape) {
        score++
        document.getElementById(r + c + r * offset).style.backgroundColor = "green"
        r++
        c--
    }

    if (score >= toReach) {
        return true
    }
    else {
        document.querySelectorAll(".gridcell").forEach(el => el.style.backgroundColor = 'white');
        return false
    }

}
// ---------------------------------------------------------------------------------------------------

// ----------------------------- DRAW ------------------------------------------
function checkDraw() {
    let cpt = 0
    // compte cellules vides restantes
    document.querySelectorAll(".gridcell").forEach(el => el.textContent == "" ? cpt++ : cpt)

    return cpt == 0 ? true : false // Match nul si aucune cellule vide
}


// ------------------------------ IA RANDOMIZER ---------------------------------------
function iaTurn() {
    let r = 0
    let c = 0
    let offset = tabGameContent[0].length - 1 // offset pour id cellule

    r = Math.floor(Math.random() * tabGameContent.length)    // position raw random sur tab 2d
    c = Math.floor(Math.random() * tabGameContent[0].length) // position col random sur tab 2d

    while (tabGameContent[r][c] != "") { // relance random si case non vide

        r = Math.floor(Math.random() * tabGameContent.length)
        c = Math.floor(Math.random() * tabGameContent[0].length)

    }
    setTimeout(() => {
        printToken(document.getElementById(r + c + r * offset), r, c) // imprime jeton ia apres 1s
        flag_IA = false
    }
        , 1000)
}

