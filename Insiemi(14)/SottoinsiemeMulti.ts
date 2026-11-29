import promptSync from 'prompt-sync';
const prompt = promptSync();

type StringMultiSet = { [element: string]: number }
type StringSet = { [element: string]: boolean }

//SOTTOINSIEME, verificare se a è sottoinsieme di b per ogni elemento.

function sottoinsieme(a: StringMultiSet, b: StringMultiSet): boolean {
    for (let i in a) {
        if (a[i] > b[i] || !(i in b))
            return false
    }
    return true
}

//NORMALIZZAZIONE, Trasforma in distribuzione : dividi ogni molteplicità per il totale

function normalizzazione(a: StringMultiSet): StringMultiSet {
    let sum: number = 0
    for (let i in a) { //qui faccio la somma delle occorrenze
        sum += a[i]
    }
    let nuovoa: StringMultiSet = {} //nuovo multiinsieme da restituire
    for (let j in a) { //scorro di nuovo a per creare j elementi in nuovoa, che sono le occorrenze(a:2...) fratto la somma
        nuovoa[j] = a[j] / sum
    }
    return nuovoa
}

//PARTIZIONE

function partizione(parti: StringSet[], A: StringSet): boolean {
    let controllati: StringSet = {} //quelli che ho già visto
    for (let parte of parti) {
        let vuota: boolean = true
        for (let e in parte) {
            vuota = false
            if (e in controllati || !(e in A)) {
                return false
            }
            controllati[e] = true
        }
        if (vuota)
            return false
    }
    for (let e in A) {
        if (!(e in controllati))
            return false
    }
    return true
}

//PRODOTTO CARTESIANO, Dati due insiemi A e B, 
//restituisci un array con tutte le coppie [a,b]
//con a appartente ad A e b appartenente a B

function ProdottoCartesiano(A: StringMultiSet)