function encontrarElementoUnico(array) {
    
    let single;

    while (true) {

        single = array.shift()
        if (!(array.includes(single)))
            break

        index = array.indexOf(single)
        array.splice(index, 1)
    }

    return single
}

let array = [1,7,8,6,5,2,4,0,1,5,9,9,0,7,4,8,2,6,3,3,10]
let single = encontrarElementoUnico(array)
console.log(`Elemento unitário: ${single}`)