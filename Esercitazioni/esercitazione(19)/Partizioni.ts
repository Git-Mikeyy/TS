import promptSync from 'prompt-sync';
const prompt = promptSync();

function contaPartizioni(n: number, k: number): number {
    if (n == k) {
        return 1
    }

    if (k == 1) {
        return 1
    }

    let nDaSolo: number = contaPartizioni(n - 1, k - 1)

    let nInGruppo: number = k * contaPartizioni(n - 1, k)

    return nDaSolo + nInGruppo
} //da rivedere come si fa