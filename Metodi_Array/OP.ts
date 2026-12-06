import promptSync from 'prompt-sync';
const prompt = promptSync();
//NOTA IMPORTANTE : tutti questi metodi non modificano l'array originale,
//ma restituiscono un array copia o un valore.
//video:
//https://youtu.be/J5dByj0ROmg?si=wx02S_fZpDcgJj6t

//MAP
//il metodo map va a "mappare" un elemento [array] e applica una proprietà a tutti i suoi elementi

let numeri = [10,50,100,250]

//voglio ottenere questo array raddoppiato

let doppio = numeri.map(num => num *2)

console.log(doppio)