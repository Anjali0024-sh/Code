const person ={
    name:"anjali",
    age: 23,
    city: "ballabgarh"
}
console.table(person)
person.name = "sharma";
person.age = 24;

console.log(person["name"])
for (let keys in person) {
    console.log(keys, ":" , person[keys])
}
Object.entries(person).forEach(([keys,value])=>{
   console.log(`${keys}: ${value}`);
})

const order = new Object()
order.car = "lambargini";
order.modal = 2002;
order.dear = "Sharma"

console.log(order["modal"])

