import promptSync from 'prompt-sync';
const prompt = promptSync();

function pari (n:number): boolean{
    if (n == 0) return true

    return dispari (n-1)
}

function dispari (n : number): boolean{
    if (n == 0) return false
    
    return pari (n-1)
}

//console.log (dispari (3))