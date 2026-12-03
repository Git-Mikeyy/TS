# RICORSIONE
## funzioni che utilizzano loro stesse
### Recap Funzioni Ricorsive : 
- contengono almeno una chiamata a loro stesse 
- hanno almeno un caso base, altrimenti senza, non terminano (stack overflow).  

### Funzioni che utilizzano lo stack di attivazione (pila)
- Area di memoria creata ad ogni chiamata (PUSH)
- Contiene parametri, variabili locali, e il punto in cui tornare con return (POP)  
utilizza la struttura LIFO (last in first out).

Esempio: trovare l'n-esimo numero triangolare (n>0)
```
function triangle (n:number):number{
    if (n==1) //caso base
        return 1
    else  //passo ricorsivo
        return n + triangle (n-1)
```

Le funzioni ricorsive si usano principalmente quando si hanno strutture dati che rappresentano 'collezioni' di oggetti'.

Esempio : con una lista, abbiamo un elemento e una lista di n-1 elementi , il caso base è la lunghezza della lista pari a 0.

## Ricorsione in Coda
Ricorsione in cui l'ultima operazione è la chiamata ricorsiva
  
```
function triangleCoda (n:number , s:number = 0):number{
    if (n<1)  
        return s
    return triangleCoda (n-1, s+n)
}

```
  
### Hints per la costruzione di funzioni ricorsive

- capire come smontare il programma in sotto-istanze più piccole di se stesso.
- identificare il caso base a seconda del problema, ad esempio nei numeri triangolari gli interi positivi partono da 1, quindi caso base è 1
- assumere di avere già la funzione (come se la avessimo già scritta)

Esempio : Fibonacci
la successione di fibonacci è una sequenza infinita di numeri definita ricorsiva in questo modo :
- Caso base: Fo = 0 e F1 = 1
- Passo ricorsivo : Fn = Fn-1 + Fn-2

```
function FibonacciNsimo (n: number):number{
//caso base
   
    if (n == 0){
        return 0
    }
    if (n == 1){
        return 1
    }
//passo induttivo   
    else 
        return FibonacciNsimo(n-1) + FibonacciNsimo(n-2)

}
```

```
function fibonacciNsimo(n:number):{


```