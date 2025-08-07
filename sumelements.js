function sumElements(arr) {
    let sum = 0;
    for (let num of arr) {
       sum+=num     
    }
    return sum
}
console.log(sumElements([1,2,4,5,7,8,9,9,2,99,1]))