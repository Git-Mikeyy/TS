import promptSync from 'prompt-sync';
const prompt = promptSync();

//ITERATIVA
function Reverse(a: number[]): number[] {
    let opposto: number[] = [...a] //altrimenti se facessi = a starei passando l'indirizzo e quindi modifico l'array
    let i: number = 0
    let j: number = opposto.length - 1
    let tmp: number = 0
    if (opposto.length == 0) return []
    else {
        while (i < opposto.length / 2) {
            tmp = opposto[i]
            opposto[i] = opposto[j]
            opposto[j] = tmp
            i++
            j--
        }
        return opposto
    }
}
console.log(ReverseR([1, 2, 3, 4, 9, 2]))

//RICORSIVA

//CON METODI
function ReverseR(a: number[]): number[] {
    let nuovo: number[] = [...a]
    nuovo = nuovo.reverse()
    return nuovo
}