let titles =[
  ["hobbit","1984","dune","hamlet"],
  ["shape","inferno","clean","It"],
  ["pride","frank","lock","becoming"]
];

let authors = [
  ["tolkien","orwell","herbert","Shake"],
  ["harari","dan","robert","hen"],
  ["jane","mary", "arthur","michelle"]
];

let borrows = [
  [7,12,9,4],
  [5,6,15,3],
  [8,11,10,2]
];
console.log("my first book:", titles[0][0])
console.log("my last book :",titles[2][3])
console.log("book in shelf 2, and position in 3 :",authors[2][3])

function searchAuthor(title) {
for (let i = 0; i < titles.length; i++) {
    for (let j = 0; j < titles.length; j++) {
        if(titles[i][j] === title)
          return authors[i][j]
    }
  } 
  return "not available in the shell"
}
console.log(searchAuthor())

//abhi hum modify or change krenge iss code main 
titles[0][1] = "brave boy"
authors[0][1] = "don't look at me"
console.log(" my updated new book:", titles[0][1]);         // brave boy
console.log("i updated author name:", authors[0][1]);

for (let i = 0; i < 3; i++) {
   titles[i].push(`new book ${i+1}`)
   authors[i].push(`new author name is  ${i+1}`);
   borrows[i].push(1+i);    
}
console.log(`insert titles` , titles)

// abhi mujhe delete krna hai or usme agr koi value string m h to uski jagah par empty or numbers ki jagah 0 print krna h 
titles[2][1] = "empty";
authors[2][1] = "empty";
borrows[2][1] = 0;
console.log("Deleted Title:", titles[2][1]);        
console.log("Deleted Author:", authors[2][1]);      
console.log("Deleted Borrow Count:", borrows[2][1]); 

//search section 
function searchBook(title) {
    for (let i = 0; i < titles.length; i++) {
        for (let j = 0; j < titles[i].length; j++) {
            if (titles[i][j] === title) {
                return `book "${title}": at shelf ${i} , pos ${j}`
            }
        } 
    }
    return "sorry ! this book is not available "
}
console.log(searchBook("dune"));

//sorting items alphabetically 
// function sorting(title) {
//     let alphabetically = []
//     for (let i = 0; i < titles.length; i++) {
//        for (let j = 0; j < titles[i].length; j++) {
//           alphabetically.push({
//             title: titles[i][j],
//             author: authors[i][j],
//             borrow: borrows[i][j]
//           })
        
//        }
//        alphabetically.sort((a,b)=> a.title.localeCompare(b.title));
//        for (let j = 0; j < alphabetically.length; j++) {
//           titles[i][j] = alphabetically[j].title;
//           authors[i][j] = alphabetically[j].author;
//           borrows[i][j] = alphabetically[j].borrow
        
//        }
        
//     }
// }
// sorting();
// console.log("📚 Titles by shelf:");
// console.log(titles);

// console.log("✍️ Authors by shelf:");
// console.log(authors);

// console.log("📊 Borrows by shelf:");
// console.log(borrows);

