import promptSync from 'prompt-sync';
const prompt = promptSync();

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