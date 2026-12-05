import promptSync from 'prompt-sync';
const prompt = promptSync();

//SOMMA RICORSIVA
//il trucco è decrementare l'uno e aumentare l'altro
function sommaRic (a:number , b:number) : number{
    
    if (a == 0)
        return b

    else 
        return 1 + sommaRic(a-1,b)
    //faccio scendere a ad 0 e poi aumento b di 1 per ogni volta che ho decrementato a (il numero di chiamate)
}

//PRODOTTO RICORSIVO

function prodottoRic (a:number, b:number): number{

    if (b==0)
        return 0

    else
        return a + prodottoRic (a, b-1)
    //a+b volte , se b fosse 4 , decremento 4 volte b poi lo sommo 4 volte ad a 
    //es . a=2 , b=4 -> b=3 -> ... -> b=0.
    //a+4 = 8 <- ... <- a + 2 = 4 <- a + 0 = 2 (ora passo il 2 alla chiamata ancora prima(2,2))
}
//console.log(prodottoRic (2 , 4))

//ESPONENTE RICORSIVO
//devo fare a * b volte 
//caso base in cui b = 0 allora ritorno 1 a^0 = 1
function esponenteRic (a : number, b : number): number{

    if (b == 0){
        return 1
    }

    else 
        return a * esponenteRic (a, b-1)
    //all'inizio (4,1) nella chiamata poi (4,0) e ritorna il caso base: 1
    //quindi 4 * 1 = 4 -> lo mando alla chiamata precedente -> 4 * 4 = 16
}
//console.log(esponenteRic(4,2)) //deve fare 16 