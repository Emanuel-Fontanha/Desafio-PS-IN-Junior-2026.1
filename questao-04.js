let real = parseFloat(prompt("Digite um valor monetário em reais: "))

let euro = real / 6.10
let dolar = real / 5.70

console.log(`O valor digitado foi ${real} reais.`)
console.log(`Em euro: ${euro.toFixed(2)}\nEm dólar: ${dolar.toFixed(2)}`)