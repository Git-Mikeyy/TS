import promptSync from 'prompt-sync';
const prompt = promptSync();

function isSorted (a : number[]): boolean{
    return a.reduce((acc,curr,i,arr)=>{
        if (i == 0){ //serve perché i parte da 0 sempre e vogliamo confrontarlo con arr[i-1] che sarebbe
                     //la posizione -1, quindi il primo giro (quando i = 0) lo facciamo passare
            return true
        }
        if (acc && arr[i-1] < curr){ //se acc è ancora true e se gli elementi sono strettamente crescenti
            return true
        }
        else return false
    }, true) //valore iniziale di acc
}