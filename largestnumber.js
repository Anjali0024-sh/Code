function large(arr) {
    let max = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i]>max){
            max = arr[i]
        }
        
    }
    return max
}
const arr = [457,9,45,52,66];
console.log(large(arr))