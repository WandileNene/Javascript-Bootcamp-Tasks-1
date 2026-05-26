// Exercise 1: Numbers
let integerNumber = 10;
let floatNumber = 5.5;

console.log("Integer:", integerNumber);
console.log("Float:", floatNumber);

console.log("Addition:", integerNumber + floatNumber);
console.log("Subtraction:", integerNumber - floatNumber);
console.log("Multiplication:", integerNumber * floatNumber);
console.log("Division:", integerNumber / floatNumber);
console.log("Modulus:", integerNumber % 3);
console.log("Exponentiation:", integerNumber ** 2);

// Exercise 2: Boolean and Operators

// Comparison Operators
let numA = 15;
let numB = 10;

let greaterThan = numA > numB;
let lessThanOrEqual = numA <= numB;
let equalTo = numA === numB;
let notEqualTo = numA !== numB;

console.log("Greater Than:", greaterThan);
console.log("Less Than or Equal:", lessThanOrEqual);
console.log("Equal To:", equalTo);
console.log("Not Equal To:", notEqualTo);


// x and y
let x = 8;
let y = 12;

console.log("x > y:", x > y);
console.log("x <= y:", x <= y);
console.log("x == y:", x == y);
console.log("x != y:", x != y);


// Logical Operators
let a = true;
let b = false;

console.log("a AND b:", a && b);
console.log("a OR b:", a || b);
console.log("NOT a:", !a);


// Assignment Operators
let p = 10;
p += 5;
console.log("After += :", p);
p -= 3;
console.log("After -= :", p);
p *= 2;
console.log("After *= :", p);
p /= 4;
console.log("After /= :", p);
p %= 3;
console.log("After %= :", p);