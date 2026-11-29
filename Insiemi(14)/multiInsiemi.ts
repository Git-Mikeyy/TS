import promptSync from 'prompt-sync';
const prompt = promptSync();

type StringMultiSet = {[element : string] : number}
type NumberMultiSet = {[element : number] : number}

let A : StringMultiSet = {pane : 4, rose : 5}
let B : NumberMultiSet = {20 : 4}
