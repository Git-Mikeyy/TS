import promptSync from 'prompt-sync';
const prompt = promptSync();

function mcd (a: number , b: number):number{
    if (b == 0){
        return a
    }
    else return mcd(b, a % b)
}
