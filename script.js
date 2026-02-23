const quadrado = document.querySelectorAll('.celula');
const btnReiniciar = document.querySelector('#reiniciar');
const stt = document.querySelector('#status');

let tabuleiro = ["","","","","","","","",""];
let jogador = 1;
const combinacoesVitoria = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
    [0, 4, 8], [2, 4, 6]             // Diagonais
];


function verificarGahador(){
for (const sequencia of combinacoesVitoria) {
    const [a,b,c] = sequencia//Desestruturaçao pega as combinaçoes
    console.log(sequencia)
}

}
function atualizaJogador(){
    const simbolo = (jogador === 1) ? "X" : "O";
    stt.textContent = "Vez do jogador: "+simbolo;
}
function reiniciar(){
    tabuleiro=["","","","","","","","",""];
    quadrado.forEach(c=>c.textContent="");
    jogador=1;
    console.log(tabuleiro);
    
}
quadrado.forEach(e => {
    e.addEventListener("click",(evento)=>{
        
        const index = evento.target.dataset.index;
        tabuleiro[index] = jogador;
        if (evento.target.textContent !== "") return;
        
        
        if (jogador === 1) {
            evento.target.textContent = "X";
            jogador = 0; 
        } else {
            evento.target.textContent = "O";
            jogador = 1; 
        }

        console.log("Estado do tabuleiro:", tabuleiro);
        atualizaJogador();
        verificarGahador();
    });
});

btnReiniciar.addEventListener("click",()=>{
    reiniciar();
});




