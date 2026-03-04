console.log("javascript tutorial on variables, constants, and let");

// In JavaScript, we have three ways to declare variables: var, let, and const. 
// Each of these has its own characteristics and use cases.

var a = 10; // 'var' is function-scoped and can be re-declared and updated
console.log(a); // This will print 10

a = 20; // We can update the value of 'a'
console.log(a); // This will print 20

var a = 30; // We can re-declare 'a' using 'var'
console.log(a); // This will print 30

let b = 40; // 'let' is block-scoped and can be updated but not re-declared
console.log(b); // This will print 40

b = 50; // We can update the value of 'b'
console.log(b); // This will print 50

// let b = 60; // This will cause an error because we cannot re-declare 'b' using 'let'

const c = 70; // 'const' is block-scoped and cannot be updated or re-declared
console.log(c); // This will print 70

// c = 80; // This will cause an error because we cannot update the value of 'c'
// const c = 90; // This will also cause an error because we cannot re-declare 'c' using 'const'

// In summary:
// - Use 'var' if you need function-scoped variables that can be re-declared and updated.
// - Use 'let' if you need block-scoped variables that can be updated but not re-declared.
// - Use 'const' if you need block-scoped variables that cannot be updated or re-declared.  