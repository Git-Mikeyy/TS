import promptSync from 'prompt-sync';
const prompt = promptSync();

function successioneL(n:number):number{
    if (n == 0){
        return 1
    }

    if (n == 1){
        return 2
    }

    else {
        return successioneL(n-1) + 2* (successioneL(n-2))
    }
}

console.log(successioneL(3))