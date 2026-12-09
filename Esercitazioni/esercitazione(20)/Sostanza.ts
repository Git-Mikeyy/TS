import promptSync from 'prompt-sync';
const prompt = promptSync();

/*
In un laboratorio è presente una pila di sostanze liquide rappresentata da un array di oggetti. 
Ogni sostanza (definire un tipo o interface chiamato Sostanza) è descritta da:

nome: stringa
densita: numero reale (g/cm³)


Le sostanze sono mantenute nell'array in modo che la sostanza meno densa si trovi in cima alla pila
e quella più densa in fondo.



Quando una nuova sostanza viene aggiunta:

Deve essere inserita nella posizione corretta in base alla sua densità.
Le sostanze devono rimanere ordinate per densità crescente.
Se due sostanze hanno la stessa densità, quella arrivata per prima deve rimanere prima nell'array.


Ad esempio:

[
  Alcol(0.79),
  Olio(0.92),
  Acqua(1.00),
  Mercurio(13.6)
]
Se viene aggiunta:

Glicerina(1.26)
la pila diventa:

[
  Alcol(0.79),
  Olio(0.92),
  Acqua(1.00),
  Glicerina(1.26),
  Mercurio(13.6)
]
La sostanza in cima alla pila è Alcol(0.79).



Scrivere due funzioni:

aggiungiSostanza(pila, sostanza), che inserisce una sostanza nella pila, mantenendo l'ordinamento per densità crescente;
prelevaDallaPila(pila), che restituisce e rimuove la sostanza che si trova in cima alla pila.


Annotare tutti i tipi.
*/
interface Sostanza {
    nome: string,
    densita: number
}

function aggiungiSostanza(pila: Sostanza[], sostanza: Sostanza): void {
    pila.push(sostanza)

    pila.sort((a: Sostanza, b: Sostanza) => {
        return a.densita - b.densita //ricordarsi il return , se la densita del primo è + grande del secondo, ordina in modo crescente.
    })

}

function prelevaDallaPila(pila: Sostanza[]): Sostanza | undefined {
    return pila.pop()
}