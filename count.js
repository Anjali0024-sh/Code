function isCount(str) {
    let c = [];
    for(let i of str){
        if(c[i]){
            c[i]++;
        }else{
            c[i] = 1
        }
    }
    return c
}
console.log(isCount("aaanjalli"));