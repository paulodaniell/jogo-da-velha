const quadrado = document.querySelectorAll('.celula');
const btnReiniciar = document.querySelector('#reiniciar');
const stt = document.querySelector('#status');

let tabuleiro = ["","","","","","","","",""];
let jogador = 1;

function verificarGahador(){

}
function atualizaJogador(){
    stt.textContent = "Vez do jogador: "+jogador
    console.log("dentro de att")
}
function reiniciar(){
    tabuleiro=["","","","","","","","",""];
    console.log("Dentro de reiniciar");
    quadrado.forEach(c=>c.textContent="");
    jogador=1;
    console.log(tabuleiro);
    
}
quadrado.forEach(e => {
    e.addEventListener("click",(evento)=>{
        console.log("teste");
        const index = evento.target.dataset.index;
        tabuleiro[index] = jogador;
        if(jogador=== 1){
            evento.target.textContent = "X";
            jogador=0;
            console.log(tabuleiro);
        }else{
            evento.target.textContent = "O";
            jogador=1;
            
            console.log(tabuleiro);
        }
        
    });
});

btnReiniciar.addEventListener("click",()=>{
    reiniciar();
});




