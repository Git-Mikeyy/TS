import promptSync from 'prompt-sync';
const prompt = promptSync();

/* 
Nel regno di Lilliput vige una legge bislacca: 
due persone si possono sposare solo se la somma delle loro altezze è almeno 100 cm.



Scrivere una funzione TypeScript:

function contaCoppie(altezze: number[]): number
che, dato un array con le altezze (in cm) di tutti gli abitanti, 
restituisca il numero di coppie di abitanti che si possono sposare legalmente.



Si contano coppie di persone diverse, e l'ordine non conta: (40, 60) e (60, 40) sono la stessa coppia. 
Due abitanti con la stessa altezza sono comunque persone diverse. L'array altezze non deve essere modificato.



Esempio:

altezze = [40, 50, 60, 70]


Le coppie valide sono:

(40, 60)
(40, 70)
(50, 60)
(50, 70)
(60, 70)
La coppia (40, 50) non è valida, perché 40 + 50 = 90 < 100.



Totale: 5 coppie.

contaCoppie([40, 50, 60, 70]) === 5 
*/

function contaCoppie(altezze: number[]): number {
    let coppie: number = 0

    for (let i: number = 0; i < altezze.length; i++) {
        for (let j: number = i + 1; j < altezze.length; j++) {
            if (altezze[i] + altezze[j] >= 100) {
                coppie++
            }
        }
    }
    return coppie
}
console.log(contaCoppie([40, 50, 60, 70]))