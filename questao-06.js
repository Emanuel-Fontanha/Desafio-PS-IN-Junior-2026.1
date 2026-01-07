function fibonacci (n) {

    if (n === 0 || n === 1) {
        return n
    } else {
        return fibonacci(n-1) + fibonacci(n-2)
    }

}

let num = parseInt(prompt("Digite um número inteiro positivo: "))
let sequencia = []

while (num < 1 || isNaN(num)) num = parseInt(prompt("Número inválido! Digite um número inteiro positivo: "))

for (let i = 0; i < num; i++) {
    let element= fibonacci(i)
    sequencia.push(element)
}

console.log(sequencia)