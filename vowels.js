function countVowels(str) {
    let c = 0;
    for(let char of str.toLowerCase()){
    if(char === "a" || char=== "e" || char === "i" || char === "o" || char === "u"){
        c++;
    }
    }
    return c
}
console.log(countVowels("KARAN RANDHAWA"))