function reverseStr(str) {
    let reverse = "";
    for (let char of str){
       reverse = char + reverse
    }
    return reverse
}
console.log(reverseStr("hello"))