import promptSync from 'prompt-sync';
const prompt = promptSync();

let v: number[] = [4, 7, -1, 10, 8, 22]
console.log(v.toSorted())
//[-1, 10, 22, 4, 7, 8]

function compare(a: number, b: number): number {
    return b - a //decrescente 
}

console.log(v.toSorted(compare))


function compare2(a: number, b: number): number {
    return a - b //crescente 
}

console.log(v.toSorted(compare2))