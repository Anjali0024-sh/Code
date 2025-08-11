function isPalindrome(str) {
    let rev = ""
    for (let char of str) { 
        rev = char+ rev
}
    return str === rev
}
console.log(isPalindrome("12321"))