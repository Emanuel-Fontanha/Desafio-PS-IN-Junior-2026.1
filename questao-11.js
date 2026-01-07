let n = parseInt(prompt("Digite quantos números formarão o array de inteiros: "))
let numbers = []
let isAscending = 0;

for (let i = 0; i < n; i++)
    numbers.push(parseInt(prompt(`Insira o num ${i+1}: `)))

for (let i = 0; i < (n-1); i++) {
    if (numbers[i+1] > numbers[i]) 
        isAscending++
}

console.log(`Números em ordem crescente: ${isAscending}`)