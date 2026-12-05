# Array come liste, pile e code
Abbiamo già visto come utilizzare array per tuple:
t : [number , number] = [4,1]

Ma gli array possono anche essere usati come liste, ovvero sequenze di elementi di lunghezza variabile.

Non si lavora per indici con le liste, si procede così [testa , ...resto], (testa della lista e il resto degli elementi).
Oppure possiamo anche specificare la coda, il resto è dalla testa alla (coda-1) :  [resto, coda].

### Inserimento e rimozione elementi da una lista (array)

Normalmente, abbiamo già funzioni predefinite che trattano gli array come liste, ci permottono di trattare il nostro dato strutturato come code o pile.

Ad esempio dato (A = [1,2,3,4]) abbiamo  :

- A.push(10) --> Inserisce un elemento in coda e restituice la nuova lunghezza
     
        A.push(10) -> 5 //nuova lunghezza
        A diventa = [1,2,3,4,5]

- A.pop() --> Estrae l'elemento in coda all'array e lo restituisce 

        A.pop() -> 4 //ritorna ultimo elemento dell'array
        A diventa = [1,2,3]

- A.shift() --> Estrae l'elemento in testa all'array e lo restituisce,  
side effect : sposta gli elementi rimanenti di una posizione indietro, per riempire gli spazi.

        A.shift() -> 1 //ritorna primo elemento dell'array
        A diventa = [2,3,4]

- A.unshift(10) --> Inserisce un elemento in testa all'array, restituisce la nuova lunghezza

        A.unshift(10) -> 5 //nuova lunghezza
        A diventa = [10,1,2,3,4]

## Differenza tra pila e coda

- Una Pila ha una struttura LIFO (Last in First Out) : struttura in cui l'ultimo elemento inserito (push), è il primo ad essere rimosso (dalla coda) (pop) 

- Una Coda invece ha una struttura FIFO (First in First Out) : il primo elemento ad essere inserito (push) , è il primo ad essere rimosso (dalla testa) (shift)


## Usare spread per ricorsione con liste

- [testa, ...resto]  = [1,2,3,4,5]  --> Testa : 1 , Resto : [2,3,4,5]
- [testa, ...resto] = [1]  --> Testa : 1 , Resto : []
- [testa, ...resto] = []  --> Testa : undefined , Resto : []

Possiamo scrivere facilmente algoritmi ricorsivi sulle liste con questo metodo.

![alt text](image.png)



