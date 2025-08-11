function isAnargams(str, str2) {
      let a = str.toLowerCase().split("").sort().join("")=== str2.toLowerCase().split("").sort().join("")
    return a;
}
console.log(isAnargams("silent","listen"))