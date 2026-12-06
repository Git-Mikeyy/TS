import promptSync from 'prompt-sync';
const prompt = promptSync();


function somma (...numeri : number[]):number{
    let somma : number = 0

    somma = numeri.reduce ((acc : number, curr : number) => acc + curr)

    return somma
}
console.log(somma(3,5,1,6))