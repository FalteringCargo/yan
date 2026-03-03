const avisos = document.getElementsByClassName('aviso');

const informacoes = document.getElementsByTagName('spain')

const botaoEstilo = document.querySelector('#btn-mudar-estilo')
const botaoReset = document.querySelector('#btn-reset')

botaoEstilo.onclick = function() {
    titulo.innerText = "DOM em ações";
    for (let i = 0; i < avisos.length; i++){

}

for (let span of informacoes){
    span.classList.add('span-estabilizado');
}

 document.body.classList.toggle('modo-noturno');

};

botaoReset.addEventListener('click', () => {
    location.reload();
})