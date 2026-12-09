import promptSync from 'prompt-sync';
const prompt = promptSync();

//Esempio con stringhe

function compareLen(a: string, b: string): number{
    return a.length - b.length
}

let arr: string[] = ['abc', 'abba' , 'z']
console.log(arr.sort(compareLen))
//ordina crescente per lunghezza delle stringhe
