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

function ProdottoCartesiano(A: StringSet, B : StringSet): [string, number][] {
    let arr :[string, number][] = []

    for (let a in A){
        for (let b in B){
        arr.push ([a, Number(b)])
        }
    }
return arr
}

//TOP K ELEMENTI 
/*
Restituisci i k-elementi più frequenti ordinati per molteplicità (alfabetico con parità)
Esempio : Top 3 di {a:5 , b:2, c:8, d:1 , e:6} -> {'c' , 'e' , 'a'}
*/

function kelementi (A : StringMultiSet, k : number) : string[]{
    let frequenti : string [] = []
    let scelti : StringSet = {}

    for (let i : number = 0 ; i<k ; i++){
       let migliore : string = ''
       let max : number = -Infinity
       for (let e in A){
        if(!(e in scelti) && A[e] > max){
            migliore = e 
            max = A[e]
        }
       }
       if (max == -Infinity) break
       
       frequenti.push(migliore)
       scelti[migliore] = true
    }
    return frequenti
}

//INSIEME POTENZA 
/*
Dato un insieme A, restituisci un array con tutti i suoi sottoinsiemi 
Esempio : P ({1,2}) = [{} , {1}, {2}, {1,2}]
*/

function potenza (A : StringSet) : StringSet[]{
    let P : StringSet [] = [{}] //all'inizio solo il sottoinsieme vuoto
    for (let e in A){
    let n : number = P.length  // sottoinsiemi già costruiti, lunghezza di P prima di aggiungere elementi,
                               //questo per evitare di ciclare all'infinito sugli elementi appena inseriti 
    for (let i : number = 0 ; i<n ; i++){
        let copia : StringSet = {}  //sottoinsieme vuoto da riempire
        for (let x in P[i]){
            copia[x] = true   // copia del sottoinsieme i-esimo
        }
        copia [e] = true      //...con in più e 
        P.push(copia)
      }
    }
    return P
}
console.log(potenza({'1' : true}))