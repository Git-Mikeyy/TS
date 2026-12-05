import promptSync from 'prompt-sync';
const prompt = promptSync();

function posizioniPari(a: number[]): number[] {

    if (a.length < 2) {
        return [a[0]]
    }

    else {
        return ([a[0]].concat(posizioniPari(a.slice(2))))
    }
}
console.log(posizioniPari([]))