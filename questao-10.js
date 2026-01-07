let clients = ["João", "Maria", "Carlos", "Joaquim"]
let menu = 0;
let options = [1, 2, 3]

for (let i = 0; i < clients.length; i++)
    console.log(`${i+1}º: ${clients[i]}`)
console.log("=--=--=--=--=--=--=")

console.log("Bem-vindo à fila! Selecione uma das opções digitando seu código (1, 2 ou 3) para prosseguirmos.")
menu = parseInt(prompt("1: Novo Cliente. \n2: Atender Cliente. \n3: Sair."))
while (!(options.includes(menu))) 
    menu = parseInt(prompt("Opção inválida! Escolha novamente. \n\n1: Novo Cliente. \n2: Atender Cliente. \n3: Sair."))

while (menu !== 3) {

    let name;

    switch (menu) {
        case 1:
            name = prompt("Digite o nome do novo cliente: ");
            clients.push(name);
            break;
        case 2:
            name = clients.shift()
            alert(`Cliente em atendimento: ${name}`)
            break;
    }

    for (let i = 0; i < clients.length; i++)
        console.log(`${i+1}º: ${clients[i]}`)
    console.log("=--=--=--=--=--=--=")

    menu = parseInt(prompt("1: Novo Cliente. \n2: Atender Cliente. \n3: Sair."))
    while (!(options.includes(menu))) 
        menu = parseInt(prompt("Opção inválida! Escolha novamente. \n\n1: Novo Cliente. \n2: Atender Cliente. \n3: Sair."))
}