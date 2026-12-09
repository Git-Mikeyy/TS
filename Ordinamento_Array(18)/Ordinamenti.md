# Ordinare un Array
Per ordinare facilmente un array possiamo usare la funzione (metodo) .sort()
Se non viene specificato a sort in che modo ordinare l'array, lui lo ordina in modo crescente

NOTA : il sort guarda solo la prima cifra, quindi se ho 22, per lui è 2

### esempio corretto :
            
        let a: number[] = [1,3,0,4,6]
        a.sort()
        console.log(a)
        //[0,1,3,4,6]   V

### esempio sbagliato:

        let v: number[] = [4,7,-1,10,8,22]
        v.sort()
        console.log(v)
        //[-1,10,22,4,7,8]   X

## Documentazione (JS) del sort()
Il metodo sort() degli array ordina gli elementi di un array sul posto (in place) e
restituisce un riferimento allo stesso array, ora ordinato. L’ordine predefinito è
crescente e si basa sulla conversione degli elementi in stringhe, di cui si
confrontano poi le sequenze di valori delle unità di codice UTF-16.

### MOLTO UTILE:
Per non modificare l'array originale e crearne una shallow copy, si usa il metodo ".toSorted()"
S maiuscola!!!

Ora concentriamoci su cosa chiede la funzione sort() come parametri (opzionali):

- a, il primo elemento da confrontare
- b, il secondo elemento da confrontare

Questo restituisce:

- un valore negativo, se a viene prima di b
- un valore positivo, se b viene prima di a 
- zero o NaN se a e b sono uguali

### Esempio con stringhe: 

```
function compareLen(a: string, b: string): number{
    return a.length - b.length
}

let arr: string[] = ['abc', 'abba' , 'z']
console.log(arr.sort(compareLen))
//ordina crescente per lunghezza delle stringhe
```


### Corretto metodo per ordinare crescente e decrescente (sort o toSorted)

```
let v: number[] = [4,7,-1,10,8,22]
console.log(v.toSorted())
//[-1, 10, 22, 4, 7, 8] 

function compare (a: number, b: number): number{
    return b - a //decrescente 
}

console.log(v.toSorted(compare))
//[22,10,8,7,4,-1]

function compare2 (a: number, b: number): number{
    return a - b //crescente 
}

console.log(v.toSorted(compare2))
//[-1,4,7,8,10,22]

```

Quindi, si scrive una funzione che confronta la grandezza (o lunghezza ecc), lo si manda al sort per ordinare in modo corretto.

## Ordinamenti
- Selection Sort

- Merge Sort
- Quick Sort
- Radix Sort