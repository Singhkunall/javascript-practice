// nn bb ss u 
// nn - number
// bb - boolean
// ss - string, symbol
// u - undefined

// Primitive data types in JavaScript are the most basic data types that are not objects and have no methods. 
// They include:
// 1. Number: Represents both integer and floating-point numbers. For example:
let num = 42; // This is a number
console.log(num); // This will print 42

// 2. String: Represents a sequence of characters. For example:
let str = "Hello, world!"; // This is a string
console.log(str); // This will print "Hello, world!"

// 3. Boolean: Represents a logical entity that can have two values: true or false. For example:
let isJavaScriptFun = true; // This is a boolean
console.log(isJavaScriptFun); // This will print true

// 4. Undefined: Represents a variable that has been declared but has not been assigned a value. For example:
let undefinedVariable; // This variable is declared but not assigned a value
console.log(undefinedVariable); // This will print undefined

// In addition to these primitive data types, JavaScript also has the null value, which represents the intentional absence of any object value.
let nullValue = null; // This variable is assigned the value null
console.log(nullValue); // This will print null

let symbolValue = Symbol("unique"); // This is a symbol
console.log(symbolValue); // This will print Symbol(unique)

// Primitive data types are immutable, meaning that their values cannot be changed once they are created. 
// When you perform operations on primitive data types, a new value is created rather than modifying the existing value.


// In summary, the primitive data types in JavaScript are Number, String, Boolean, Undefined, Null, symbol, and BigInt. 
// They are immutable and do not have methods, making them the most basic building blocks of data in JavaScript.

// Objects in JavaScript...... or Non-primitive data types...

const item = {
    name: "Laptop",
    price: 999.99,
    isAvailable: true
}
console.log(item); // This will print the object with its properties and values

console.log(item["name"]); // This will print "Laptop"

// In JavaScript, objects are collections of key-value pairs. They can contain properties and methods. 
// Objects are mutable, meaning that their properties can be changed after they are created. 
// They are a fundamental part of JavaScript and are used to store and manipulate data in a structured way.