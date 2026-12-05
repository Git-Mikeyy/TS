# Spread e Rest
spread e rest si esprimono con tre puntini consecutivi (...) . 
spread trasforma un dato struttato in singoli elementi;
rest fa il contrario.


rest in una funzione :
function f (p1: number , p2 : number , ...args : number[]) : void{}

Il rest deve essere l'ULTIMO parametro, è un array di parametri di tipo number inclusi dopo i primi 2

Abbiamo anche on oggetto "arguments" che è presente in ogni scope di funzione . Ad esempio :

    f(9,2,5,7) si ha che  
    arguments = {"0" : 9 , "1" : 2 , "2" : 5 , "3" : 7}

