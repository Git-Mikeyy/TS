import promptSync from 'prompt-sync';
const prompt = promptSync();

let A: number[] = [2, 6, 4, 7]

//PUSH

A.push(9) // A = [2,6,4,7,9], ritorna 5
//console.log(A)

//POP

A.pop()  // A = [2,6,4], ritorna 7
//console.log(A)

//SHIFT

A.shift() // A = [6,4,7], ritorna 2
//console.log(A)

//UNSHIFT

A.unshift(3) // A = [3,2,6,4,7] , ritorna 5
//console.log(A)