var numSelecionado = null;   // controla a entrada
var erros = 0;
var tabela;
var solucao;

window.onload = function() {
    setGame();
}

// função que cria o tabuleiro
function setGame(){
        for (let i=1; i<=9; i++){
            let numero = document.createElement("div");
            numero.id = i
            numero.innerText = i;
            numero.addEventListener("click", selectNumber);
            numero.classList.add("numero");
            document.getElementById("opcoes").appendChild(numero);
        }

    for (let j=0; j<9; j++){
        for (let k=0; k<9; k++){
            let opcoes = document.createElement("div");
            opcoes.id = j.toString() + "-" + k.toString();
            let valor = tabela[j][k]; 
            if (valor != 0) { 
               opcoes.innerText = valor;
               opcoes.classList.add("jogo-inicial");
               opcoes.classList.add("quadrado-inicial"); 
            }
            if (j == 2 || j == 5) {
                opcoes.classList.add("linha-horizontal")
            }
            if (k == 2 || k ==5)
                opcoes.classList.add("linha-vertical");
            opcoes.addEventListener("click", selectQuadrado)
            opcoes.classList.add("quadrados");
            document.getElementById("tabela").append(opcoes);
        }
    }
}

// função que seleciona o botão da jogada
function selectNumber (){
    if (numSelecionado != null) {
        numSelecionado.classList.remove("number-selected");
    }
    numSelecionado = this;
    numSelecionado.classList.add("number-selected");
}

// função para validação de jogada

function selectQuadrado() {
    if (numSelecionado) {
        if (this.innerText != "") {
            return;
        }       
        let coords = this.id.split("-");
        let j = parseInt(coords[0]);
        let k = parseInt(coords[1]);

        if (solucao[j][k] == numSelecionado.id) {
            this.innerText = numSelecionado.id;
            if (checkWin()) {
                handleWin();
            }
        }
        else {
            erros += 1;
            document.getElementById("erros").innerText = erros;
        }
    }
}

// função para confetis

function handleWin() {
    const h1 = document.querySelector('h1');
    h1.innerText = "🎉 VOCÊ GANHOU! 🎉";    
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 180,
            origin: { y: 0.6 } 
        });
    }
}

// função para checagem de vitoria

function checkWin() {
    for (let j = 0; j < 9; j++) {
        for (let k = 0; k < 9; k++) {
            let tileId = j.toString() + "-" + k.toString();
            let tile = document.getElementById(tileId);
            if (tile.innerText === "") {
                return false;
            }
        }
    }
    return true;
}

// função que completa o tabuleiro

function fillBoardWithSolution() {
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let tileId = r.toString() + "-" + c.toString();
            let tile = document.getElementById(tileId);
            if (!tile.classList.contains("jogo-inicial")) {
                tile.innerText = solucao[r][c];
            }
        }
    }
}

// função para desistência

function giveUp() {
    fillBoardWithSolution();
    const h1 = document.querySelector('h1');
    h1.innerText = "😢 Não foi dessa vez. Tente novamente!";
}

// função para cliques das teclas numéricas

document.addEventListener('keydown', (event) => {
    let teclaPressionada = event.key;
    if (teclaPressionada >= '1' && teclaPressionada <= '9') {
        let elementoNumero = document.getElementById(teclaPressionada);
        
        if (elementoNumero) {
            if (numSelecionado != null) {
                numSelecionado.classList.remove("number-selected");
            }
            numSelecionado = elementoNumero;
            numSelecionado.classList.add("number-selected");
        }
    }
});

// Função que encontra o quadrado vazio 

function findEmpty(board) {
    for (let j = 0; j < 9; j++) {
        for (let k = 0; k < 9; k++) {
            if (board[j][k] === 0) {
                return [j, k];
            }
        }
    }
    return null;
}

// Função que checa se o numero e valido naquela posicao

function isSafe(board, j, k, num) {
    for (let x = 0; x < 9; x++) {
        if (board[j][x] === num) return false;
    }
    for (let x = 0; x < 9; x++) {
        if (board[x][k] === num) return false;
    }
    let startRow = j - j % 3;
    let startCol = k - k % 3;
    for (let i = 0; i < 3; i++) {
        for (let l = 0; l < 3; l++) {
            if (board[i + startRow][l + startCol] === num) return false;
        }
    }
    return true;
}

// Função que gera o tabuleiro , o gabarito 

function generateBoard(board) {
    let emptyPos = findEmpty(board);
    if (!emptyPos) {
        return true;
    }

    let [j, k] = emptyPos;
    let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);

    for (let i = 0; i < 9; i++) {
        let num = nums[i];
        if (isSafe(board, j, k, num)) {
            board[j][k] = num;
            if (generateBoard(board)) {
                return true;
            }
            board[j][k] = 0;
        }
    }
    return false;
}

// Função que transforma o jogo, remove numeros de posicoes aleatorias do tabuleiro de gabarito

function createPuzzle(solvedBoard, removeCount) {
    const newSolution = solvedBoard.map(arr => [...arr]); 
    const newTabela = solvedBoard.map(arr => [...arr]);
    let cellsToRemove = removeCount; 
    
    while (cellsToRemove > 0) {
        let j = Math.floor(Math.random() * 9);
        let k = Math.floor(Math.random() * 9);

        if (newTabela[j][k] !== 0) {
            newTabela[j][k] = 0;
            cellsToRemove--;
        }
    }

    return { newTabela, newSolution };
}