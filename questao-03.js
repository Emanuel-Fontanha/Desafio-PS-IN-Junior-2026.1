function verificarIdades (anos) {

    let anoAtual = parseInt(prompt("Digite em qual ano estamos: "))
    let array = []

    for (let x of anos) {

        let idade = anoAtual - x

        if (idade >= 18) {
            array.push("maior")
        } else {
            array.push("menor")
        }
    }

    return array
}

let data = 2000
let anos = []
let array = []

while (data !== 0) {
    data = parseInt(prompt("Digite os anos de nascimento das pessoas. \nQuando quiser parar, digite '0'.\n\nDigite um ano: "))
    if (data !== 0) anos.push(data)
}

array = verificarIdades(anos)

for (let i = 0; i < array.length; i++) {
    console.log(`Pessoa ${i+1}: ${array[i]} de idade.`)
}