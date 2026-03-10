let num = [5,7,1,3,9]
num.sort()
console.log(num)   
console.log(`O vetor tem ${num.length} posições`) 
let pos = num.indexOf(3)
if (pos == -1) {
    console.log('O valor não foi encontrado')
}else {
    console.log(`O valor 3 está na posição ${pos}`)
}