import promptSync from 'prompt-sync';
const prompt = promptSync();

/*
Abbiamo a disposizione monete di alcuni tipi (ad esempio da 1, 2 e 5 centesimi), 
e di ogni tipo possiamo usarne quante vogliamo.



Vogliamo sapere in quanti modi diversi si può pagare esattamente un certo importo.



Conta solo quante monete di ogni tipo si usano, non l'ordine in cui si danno: 
2 + 2 + 1 e 1 + 2 + 2 sono lo stesso modo.

Scrivere una funzione TypeScript:

function contaModi(importo: number, monete: number[]): number
che restituisca il numero di modi diversi di pagare importo usando le monete i cui valori sono elencati in monete. 
Si assuma che importo sia un intero ≥ 0 e che monete contenga interi positivi tutti diversi tra loro.



Vincoli

Utilizzare esclusivamente la ricorsione (niente cicli for, while, do/while).
L'array monete non deve essere modificato.


Hint: Si suggerisce di ragionare sulla prima moneta dell'elenco.



Esempi

Per importo = 5 e monete = [1, 2, 5] i modi possibili sono:

5
2 + 2 + 1
2 + 1 + 1 + 1
1 + 1 + 1 + 1 + 1
quindi:

contaModi(5, [1, 2, 5]) === 4


Per importo = 4 e monete = [1, 2] i modi sono 2 + 2, 2 + 1 + 1 e 1 + 1 + 1 + 1:

contaModi(4, [1, 2]) === 3
Se l'importo non si può pagare, i modi sono 0:

contaModi(3, [2]) === 0
*/

function contaModi(importo: number, monete: number[]): number{
    if (importo == 0){
        return 1 //ho trovato una combinazione corretta
    }
    if (importo < 0 ){
        return 0 //sono andato in negativo, quindi ho sforato
    }
    if (monete.length == 0){
        return 0
    }

    else return contaModi(importo - monete[0], monete) + contaModi(importo, monete.slice(1));
}
console.log(contaModi(5, [1,2,5]))