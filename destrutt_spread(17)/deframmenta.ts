import promptSync from 'prompt-sync';
const prompt = promptSync();

function deframmenta (a:number[]): number[]{
    return a.filter((num,i)=>{
        if (i==0) //il primo va controllato SOLO con quello di destra 
            return a[i] == a[i+1]
        else
        return a[i] == a[i+1] || a[i-1] == a[i]
    })
}

console.log(deframmenta([2,3,3,3,4,4,5,6,6]))