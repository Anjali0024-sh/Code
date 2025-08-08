let count = 0;
const value = document.getElementById("value");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

incBtn.addEventListener("click",()=>{
    count++;
    value.textContent = count;
})
decBtn.addEventListener("click",()=>{
    count--;
    value.textContent = count;
})
resetBtn.addEventListener("click",()=>{
    count = 0
    value.textContent = count;
})