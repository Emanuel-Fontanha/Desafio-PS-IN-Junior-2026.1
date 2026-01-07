function adicionarJogador (nome, idade, posicao, pontuacao, time) {
    
    let jogador = {}

    jogador.nome = nome
    jogador.idade = idade
    jogador.posicao = posicao
    jogador.pontuacao = pontuacao
    
    time.push(jogador)

    return time
}

function buscarPorPosicao (pos, time) {
    
    let inPosition = []

    for (let player of time) { 
        if (player.posicao === pos) 
            inPosition.push(player.nome)
    }

    return inPosition
}

function listarTime (time) {
    
    console.log("Seguem abaixo os jogadores presentes no time até o momento:")
    for (let player of time)
        console.log(player.nome)
}

function calcularPontuacaoMedia (time) {

    let soma = 0
    let media;

    for (let player of time) soma += player.pontuacao
    
    media = (soma / time.length)
    return media
}



let time = []
let menu;
let options = [1, 2, 3, 4, 5]

console.log("Bem-vindo ao menu! Escolha uma entre as 5 opções dispostas selecionando seu código (1, 2, 3, 4 ou 5) para prosseguirmos.")

menu = parseInt(prompt("1: Adicionar jogador. \n2: Buscar por posição. \n3: Listar time. \n4: Calcular pontuação média. \n5: Sair."))
while (!(options.includes(menu))) {
    alert("Opção inválida! Escolha novamente.")
    menu = parseInt(prompt("1: Adicionar jogador. \n2: Buscar por posição. \n3: Listar time. \n4: Calcular pontuação média. \n5: Sair."))
}

while (menu != 5) {

    switch (menu) {

        case 1:

            alert("Insira os dados necessários para prosseguirmos.")
            let nome = prompt("Nome: ")
            let idade = parseInt(prompt("Idade: "))
            let posicao = parseInt(prompt("Posição: "))
            let pontuacao = parseFloat(prompt("Pontuação: "))

            time = adicionarJogador(nome, idade, posicao, pontuacao, time)
            break;

        case 2:

            let inPosition = []
            let pos = parseInt(prompt("Insira a posição procurada: "))
            inPosition = buscarPorPosicao(pos, time)
            
            if (inPosition.length === 0) {
                console.log("Não há jogadores nessa posição.")
            } else {
                console.log(`Jogadores na posição ${pos}: ${inPosition}`)
            }
            break;

        case 3:

            listarTime(time)
            break;

        case 4:

            let media = calcularPontuacaoMedia(time)
            console.log(`Pontuação média do time: ${media.toFixed(2)}`)
            break;
    }

    menu = parseInt(prompt("1: Adicionar jogador. \n2: Buscar por posição. \n3: Listar time. \n4: Calcular pontuação média. \n5: Sair."))
    while (!(options.includes(menu))) {
        alert("Opção inválida! Escolha novamente.")
        menu = parseInt(prompt("1: Adicionar jogador. \n2: Buscar por posição. \n3: Listar time. \n4: Calcular pontuação média. \n5: Sair."))
    }
}