let inputMessage = prompt("Digite uma frase qualquer: ").toLowerCase().split("")
let phrase = []
let len;
let isPalindrome = true

for (item of inputMessage) {
    if (item !== ' ') phrase.push(item)
}

len = phrase.length
for (let i = 0; i < Math.floor(len/2); i++) {
    if (!(phrase[i] === phrase[len - 1 - i])) {
        isPalindrome = false
        break
    }
}

if (!isPalindrome) {
    console.log("A frase NÃO é um palíndromo! :(")
} else {
    console.log("A frase é um palíndromo! :)")
}