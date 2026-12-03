import promptSync from 'prompt-sync';
const prompt = promptSync();

function fibonacciPrimiN (n : number): number[]{
   
   
    if (n==0){
        return [0]
    }

    if (n==1){
        return [0,1]
    }
//devo ragionare che so già i numeri fino a n-1 quindi
    else {
        let precedenti : number[] = fibonacciPrimiN(n-1)
        /*chiamo tutti i numeri n-1 fino a che non arrivo al caso base n==1 che restituisce [0,1] al chiamante.
        Ora precedenti == [0,1], le altre chiamate rimangono in sospeso e vado avanti...*/

        /*qui ora somma gli ultimi due numeri che sono per ora nell'array, calcola e poi li pusha nell'array */
        let nuovoNumero : number = precedenti [precedenti.length - 1] + precedenti [precedenti.length - 2]

        precedenti.push(nuovoNumero)
        //ho pushato tutti i numeri 
        return precedenti
    }
   
    }