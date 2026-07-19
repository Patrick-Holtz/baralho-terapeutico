
let baralho=[];
/*
Variável que armazenará todas as cartas.

let = variável que pode mudar de valor.

[] = cria uma lista (vetor) vazia.
*/

function criarBaralho(){
/*
Criamos uma função chamada criarBaralho().

Ela será responsável por colocar
as 54 cartas dentro da variável baralho.
*/

    baralho=[];
    /*
    Esvazia completamente o baralho.

    Isso evita que as cartas sejam
    adicionadas duas vezes caso
    a função seja chamada novamente.
    */

    for(let i=1;i<=54;i++){
    /*
    for = laço de repetição.

    Funciona assim:

    let i=1
        Começa em 1.

    i<=54
        Continua enquanto i for menor
        ou igual a 54.

    i++
        Soma 1 a cada repetição.

    Resultado:

    i = 1

    i = 2

    i = 3

    ...

    i = 54
    */


        let numero=String(i).padStart(2,"0");
        /*
        String(i)

        Converte o número para texto.

        Exemplo:

        1 -> "1"

        padStart(2,"0")

        Acrescenta zeros à esquerda
        até o texto possuir 2 caracteres.

        Resultado:

        1 -> "01"

        2 -> "02"

        10 -> "10"

        54 -> "54"
        */

        baralho.push("cartas/carta_"+numero+".png");
        /*
        push()

        Adiciona um novo item ao final
        da lista.

        Após algumas repetições
        o vetor ficará parecido com:

        cartas/carta_01.png

        cartas/carta_02.png

        cartas/carta_03.png

        ...
        */

    }


    atualizar();
    /*
    Chama outra função.

    Ela atualiza o texto:

    "Cartas restantes: 54"
    */

}


function embaralhar(){

    let carta=document.getElementById("carta");
    /*
    Procura a imagem da carta.
    */


    carta.classList.add("embaralhando");
    /*
    Adiciona a classe CSS.

    Isso faz a animação começar.
    */


    setTimeout(function(){

        carta.classList.remove("embaralhando");

    },500);
    /*
    Depois de meio segundo

    remove a classe.

    Assim ela poderá ser usada novamente.
    */



    for(let i=baralho.length-1;i>0;i--){

        let j=Math.floor(Math.random()*(i+1));

        [baralho[i],baralho[j]]=[baralho[j],baralho[i]];

    }

}

function sortear(){
/*
Retira uma carta do baralho.
*/

    if(baralho.length==0){
    /*
    Verifica se ainda existem cartas.

    Se o tamanho do vetor
    for igual a zero...
    */

        alert("Acabaram as cartas!");
        /*
        Mostra uma caixa de aviso.
        */

        return;
        /*
        Encerra imediatamente
        esta função.

        Nada abaixo será executado.
        */
    }


    let carta=baralho.pop();
    /*
    pop()

    Remove o último elemento
    da lista.

    Além de remover,

    devolve esse elemento.

    Guardamos esse valor
    dentro da variável carta.
    */

    document.getElementById("carta").src=carta;
    /*
    Procura a imagem:

    <img id="carta">

    Depois altera seu atributo "src".

    Assim a imagem exibida muda.
    */

    atualizar();
    /*
    Atualiza o contador de cartas.
    */
}

document.getElementById("reiniciar").addEventListener("click", function() {
    location.reload();
});

function atualizar(){
/*
Atualiza o texto da página.
*/

    document.getElementById("contador").innerHTML=
    "Cartas restantes: "+baralho.length;
    /*
    document
        representa a página.

    getElementById("contador")
        procura o elemento:

        id="contador"

    innerHTML
        troca o texto que está
        dentro desse elemento.

    Resultado:

    Cartas restantes: 53
    */

}

criarBaralho();
/*
Executa a função assim que
a página é aberta.

Cria as 54 cartas.
*/

embaralhar();
/*
Mistura o baralho automaticamente.

Assim o usuário já começa
com um baralho embaralhado.
*/