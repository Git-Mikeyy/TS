import promptSync from 'prompt-sync';
const prompt = promptSync();

function ops (operator : string , ...numbers : number[]) : number|undefined{

    switch (operator) {
        case '+' :
            return  numbers.reduce((acc: number, curr: number)=> acc + curr)
        
        case '-' :
            return numbers.reduce((acc: number, curr: number)=> acc - curr)
        
        case '*' :  
             return numbers.reduce((acc: number, curr: number)=> acc * curr)
             
        case '/' : 
             return numbers.reduce((acc: number, curr: number)=> acc / curr)
        
        case '^' :
             return numbers.reduce((acc: number, curr: number)=> acc ** curr)
    }
    
}

let numeri : number[] = [2,8]

console.log (ops('+',...numeri ))