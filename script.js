
 
 
// ////////////////////////
// let c = [3];
// let d = [...c]; //deep copy? //... make a new array it  d and c doesnot  have same reference in the memory
// d.push(4);
 
// console.log(c); //[3]
// console.log(d); //[3,2]
// console.log(c===d); //false
 
// ////////
// let a = [{ count: 1 }];
// let b = [...a]; //does a and b has same location? no b = [{count:1}];
 
// b[0].count = 10; //b = [{count:10}];
 
// console.log(a);
// console.log(b);
// console.log(a === b);
// console.log(a[0] === b[0]);
 
// //The spread operator creates a new outer array, but the nested object is still shared.
// ///////////////
 
// let a = [{ count: 1 }];
// let b = structuredClone(a);
 
// b[0].count = 10;
 
// console.log(a); // [{ count: 1 }]
// console.log(b); // [{ count: 10 }]
 
// ////////
// /* Shallow copy: Creates a new outer object but shares references to nested objects with the original.
// - Deep copy: Creates a fully independent copy, including nested objects, 
// with no shared object references between the original and the copy. */
 


// const x;
// console.log(x)
// x = 20
// console.log(x) // 10



// var count = 111;
// console.log(count); // 111
// var count = 222; // no errors
// console.log(count); // 222


// let count = 111;
// console.log(count); // 111
// let count = 222; // SyntaxError: Identifier 'count' has already been declared
// console.log(count);


// const count = 111;
// console.log(count); // 111
// const count = 222; // SyntaxError: Identifier 'count' has already been declared
// console.log(count);



// TDZ (Temporal Dead Zone) - period from the start of the block until 
// code execution reaches the place where the variable is declared and initialized.

// console.log(user); // undefined
// var user = "Oleksandr";

// console.log(user) // ReferenceError: Cannot access 'user' before initialization
// let user = "Oleksandr";

// console.log(user) // ReferenceError: Cannot access 'user' before initialization
// const user = "Oleksandr";



















// why this inside a function refer to the windows object 

// {} vs global variable in node environment, apply vs bind vs call

const user = { name: 'Oleksandr' };
const { role = "admin" } = user;

console.log(user)

// in which case might required || and ??



// console.log(x == undefined); // true

// var x;
 
// (function () {

//   console.log(x); // undefined

//   var x = "local value";

//   console.log(x)

// })()

// console.log(x)
 
// console.log(globalThis)
 
