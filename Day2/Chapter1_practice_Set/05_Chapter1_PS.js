//Q1. Create a variable of type string and try to add a number to it.

let str = "The number is: ";
let num = 42;

let result = str + num; // This will concatenate the string and the number
console.log(result); // This will print "The number is: 42"

// In JavaScript, when you add a number to a string, it performs type coercion and 
// converts the number to a string before concatenating.  
// So, in this case, the number 42 is converted to the string "42" and
// then concatenated with "The number is: ", resulting in "The number is: 42".

//Q2 Use typeof operator to find the datatype of the string in the last question
console.log(typeof result);

//Q3 Create a const object in JavaScript. Can you change it later?
const myObject = {
    name: "Kunal",
    age: 30,
    city: "New York",
    skills: ["JavaScript", "Python", "Java"]
}
//Q4. Try to change the properties of the const object. Are you able to do it?


myObject["name"] = "kajal" // We can change the properties of a const object, but we cannot reassign the object itself
myObject["friends"] = ["Alice", "Bob", "Charlie"] // We can also add new properties to a const object   
console.log(myObject);

// Q5. Create a word-meaning dictionary of 55 words.

const wordMeaningDictionary = {
    "aberration": "a departure from what is normal, usual, or expected",
    "convivial": "friendly, lively, and enjoyable",
    "ephemeral": "lasting for a very short time",
    "gregarious": "fond of company; sociable",
    "loquacious": "tending to talk a great deal; talkative",
   
}
console.log(wordMeaningDictionary);