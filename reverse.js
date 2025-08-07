function reverseArr(arr) {
    let a = [];
    for(let i = 0 ; i<arr.length; i++){
        a.unshift(arr[i]) === arr[i]
    }
    return a
}
console.log(reverseArr([2,4,5,8,9,7]))