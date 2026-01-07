let shouldGoOn = 's'

while (shouldGoOn === "s") {
    
    let num = parseInt((prompt("Digite um número inteiro positivo: ")))
    let fatorial = 1

    while ((isNaN(num)) || (num < 1))
        num = parseInt((prompt("Número inválido! Digite um número inteiro positivo: ")))

    for (let i = 1; i < num + 1; i++) fatorial *= i
    
    console.log(`Fatorial de ${num}: ${fatorial}`)
    shouldGoOn = prompt("Calcular outro fatorial? Digite S ou N").toLowerCase()
}