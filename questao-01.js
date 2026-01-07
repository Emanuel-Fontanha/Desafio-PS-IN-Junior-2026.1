let a = parseFloat(prompt("Insira A: "))
let b = parseFloat(prompt("Insira B: "))
let c = parseFloat(prompt("Insira C: "))

if (a !== 0) {

    let delta = (b*b) - (4*a*c)
    
    if (delta > 0) {
        let r1 = ((-b) + (delta**0.5)) / (2*a)
        let r2 = ((-b) - (delta**0.5)) / (2*a)
        console.log("Existem 2 raízes reais e distintas: ", r1, r2)
    } else if (delta === 0) {
        let r = ((-b) + (delta**0.5)) / (2*a)
        console.log("Existe uma raíz real: ", r)
    } else {
        console.log("Não existem raízes reais para essa equação.")
    }
} else {
    alert("O valor de A deve ser diferente de 0 para existir uma função de segundo grau!")
}