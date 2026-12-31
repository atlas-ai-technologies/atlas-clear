export function toggleSelection(selected,id){return selected.includes(id)?selected.filter(v=>v!==id):selected.length<2?[...selected,id]:selected;}
