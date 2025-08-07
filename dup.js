function dup(arr) {
    const unique = [];
    for (let i = 0; i < arr.length; i++) {
        if(unique.indexOf(arr[i])=== -1){
            unique.push(arr[i])
        }
        
    }
    return unique;
}
console.log(dup([1,2,3,1,2,1,2,33,1,2,3,5,4,5,66,44,5,7]));