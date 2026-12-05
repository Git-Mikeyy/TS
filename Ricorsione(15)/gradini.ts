import promptSync from 'prompt-sync';
const prompt = promptSync();

function altezza(n: number): number {

    if (n == 0)
        return 0

    if (n % 2 == 1) {
        return 1 + altezza(n - 1)
    }
    else return 2 + altezza(n - 1)

}
console.log(altezza(2))