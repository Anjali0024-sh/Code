function frequencyOfNumber(arr,target) {
    let c = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i]=== target){
            c++
        }
        
    }
    return c
}
const arr = [5,8,44,8,2,4,1,4,1,5,5,5,1,2,5,5,8,5]
console.log(frequencyOfNumber(arr,5));