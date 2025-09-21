// array = a variable like structure that can hold
//         more than 1 value

let fruits = ["apple", "orange", "banana"];

// fruits[3] = "coconut";
// fruits.push("coconut");
//fruits.pop();  //removes last element
//fruits.unshift("mango"); //adds it to the first element
//fruits.shift();

/*
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);
*/

/*
let numOfFruits = fruits.length;
let index = fruits.indexOf("apple"); //shows which elements is apple

console.log(index);
*/

fruits.sort().reverse();

for(let i = 0; i < fruits.length; i++){  // (let i = fruits.length - 1; i >= 0; i--);
    console.log(fruits[i]);
}

for(let fruit of fruits){ //like a shortcut
    console.log(fruit);
}