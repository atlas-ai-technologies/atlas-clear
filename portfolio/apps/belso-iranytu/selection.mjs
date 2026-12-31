export function toggleSelection(selected,id){return selected.includes(id)?selected.filter(v=>v!==id):selected.length<2?[...selected,id]:selected;}

export function beginTestAttempt(testId,tests){
 if(!tests.some(test=>test.id===testId))throw new Error('Ismeretlen teszt.');
 return {testId,step:0,answers:{},currentReceipt:null,portraitReceipt:null,report:null,preview:false};
}
