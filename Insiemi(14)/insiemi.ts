import promptSync from 'prompt-sync';
const prompt = promptSync();

type StringSet = {[element : string] : boolean} 
type NumberSet = {[element : number] : boolean}  

let A : StringSet = {} //insieme vuoto
let B : StringSet = {mela : true , banana : true}
let C : NumberSet = {20 : true, 80 : true}

A['pera'] = true //aggiungo un elemento, per rimuoverlo si imposta a false
A[20] = true // funziona perché 20 verrà convertito in stringa
//oppure per rimuovere:
delete B.mela

console.log(B['mela'] == true) //stampa TRUE, se ho fatto delete mette FALSE
console.log(A)