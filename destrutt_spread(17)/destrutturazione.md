# Destrutturazione

## Destrutturazione significato
Quando si prende un tipo strutturato (array, oggetto) e lo si spacchetta andando a guardare al suo interno.
```
A = [1,2,3]
let a , b , c
[a,b,c] = A  // a = 1 , b = 2 , c = 3
```

## Destrutturazione Array
Se si ha un array di array si può destrutturare così da lavore con i singoli array. Nota che bisogna dichiarare gli elementi dentro l'array come number[] e non number.

Se si destruttura tipo: let [a,b] = A , t.c A = [1,3,5], 5 verrà ignorato.

Al contrario se A ha un elemento in meno a quello che si richiede a sinistra, l'elemento mancante verrà riempito con un undefined.

Si può fare anche con valori di default tipo [a,b,c=3,d=4] = A, se A ha l'elemento corrispondente ad c o d , c o d prende il valore 
dell'array e non quello di default, ha la priorità, altrimenti valore di default.

Se si vogliono solo alcuni elementi  dell'array si può mettere a sinistra [ , , c] = A , le parti vuote resteranno vuote, come assegnare un elemento al nulla.

Possiamo fare la destrutturazione con spread: 
[a, ...r] = A // a = 1 , r = [3,5]

## Destrutturazione oggetto
A differenza dell'array, gli oggetti si destrutturano per chiavi (etichette). Ovvero se io ho un oggetto O che contiene le chiavi {n : Marco , e : 24 , s : true}, devo usare delle variabili con stesso nome e stesso tipo delle chiavi.
            
            let n : string , e : number
            {e , n} = O 
            //risulterà che e = 24, n = 'marco'

con spread : 
   
        let r : {n :string, s:boolean}
        {e, ...r} = O
        //risulterà che e = 24 , r = {n : 'marco' , s : true}

