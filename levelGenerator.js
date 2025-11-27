window.onload = function() {
    newGame();
}

// Nova função principal que aceita o parâmetro de dificuldade
function newGame(cellsToRemove = 46) // deixa um valor padrao para o inicio do jogo
 {
    let solvedBoard = Array(9).fill(0).map(() => Array(9).fill(0));
    generateBoard(solvedBoard); 
    const { newTabela, newSolution } = createPuzzle(solvedBoard, cellsToRemove); 
    tabela = newTabela; 
    solucao = newSolution;
    document.getElementById("tabela").innerHTML = "";
    document.getElementById("opcoes").innerHTML = "";
    document.getElementById("erros").innerText = 0;
    erros = 0;
    const h1 = document.querySelector('h1');
    h1.innerText = "Sudoku";
    h1.style.color = "";
    setGame(); 
}