let num = parseInt(prompt("Digite um número inteiro qualquer: "))

let resto3 = num % 3
let resto5 = num % 5

if (resto3 === 0) {
    if (resto5 === 0) {
        console.log("fizzbuzz.")
    } else {
        console.log("fizz.")
    }
} else if (resto5 === 0) {
    console.log("buzz.")
}
