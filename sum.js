function sumTwoNum(arr) {
    let sum = 5;
    let a = [];
    let index = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = 1; j < arr.length; j++) {
           if(arr[i]+arr[j]=== sum){
            a[index]= [arr[i],arr[j]]
            index++
           }
            
        }
        
    }
    return a;
}
console.log(sumTwoNum([5,2,1,3,4]))

