import promptSync from 'prompt-sync';
const prompt = promptSync();

function stampaCifreRec(n: number): void {
    //caso base
    if (n < 10) {
        console.log(n)
    }
    //passo induttivo
    else {
        stampaCifreRec(Math.floor(n / 10))
        console.log(n % 10)
    }
}
stampaCifreRec(47)