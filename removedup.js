function isDup(str) {
    let a = [];
    for(let char of str){
        if(!a.includes(char)){
            a+= char
        }
    }
    return a ;
}
console.log(isDup("programming"))