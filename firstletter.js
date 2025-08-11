function firstLetter(str) {
    if(typeof str!== "string" || str.length === 0){
        return "";
    }
    return str.split(' ').map(word=>{if(word==="") return "";return word.charAt(0).toUpperCase()+ word.slice(1).toLowerCase()}).join(' ')
}
console.log(firstLetter("hello shivani gupta"))