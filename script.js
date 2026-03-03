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


function verificarGanhador(){
for (const sequencia of combinacoesVitoria) {
    const [a,b,c] = sequencia//Desestruturaçao pega as combinaçoes
    
    if(tabuleiro[a] && tabuleiro[a]===tabuleiro[b]&& tabuleiro[a] ===tabuleiro[c]){
        return tabuleiro[a];
    }
}
    return null;
}


function atualizaJogador(){
    const simbolo = (jogador === 1) ? "X" : "O"; // condicao ? Verdadeiro : Falso
    stt.textContent = "Vez do jogador: "+simbolo;
}

function reiniciar(){
    tabuleiro=["","","","","","","","",""];
    quadrado.forEach(c=>c.textContent="");
    jogador=1;
}

quadrado.forEach(e => {
    e.addEventListener("click",(evento)=>{
        
        const index = evento.target.dataset.index;
        
        if (evento.target.textContent !== "") return;
        const simbolo = (jogador === 1) ? "X" : "O";
        

        evento.target.textContent = simbolo;
        tabuleiro[index] = simbolo;

        const vencedor = verificarGanhador();
        if (vencedor) {
            stt.textContent = "Vencedor: " + vencedor;
            reiniciar();
            return;
        }else
      
        jogador = (jogador === 1) ? 0 : 1;
      
        atualizaJogador();
        
    });
});

btnReiniciar.addEventListener("click",()=>{
    reiniciar();
});
