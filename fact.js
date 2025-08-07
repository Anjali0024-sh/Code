function factorial(arr) {
    let fact = 1;
    for(let i = 2 ; i<=arr; i++){
        fact*=i;
    }
    return fact;
}
console.log(factorial(5))