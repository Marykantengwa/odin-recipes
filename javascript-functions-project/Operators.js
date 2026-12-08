// check balance

// CHAPTER 2 Operators

const length = 6;
const width = 4;

// Calculate area
const area = length * width;

// Calculate perimeter
const perimeter = 2 * (length + width);

console.log("Area of the room: " + area + " m²");
console.log("Perimeter of the room: " + perimeter + " m");

//Assignment shortcuts

let points =20;
points += 10;
points -= 5;
points %= 4;
points /= 2;
points ++;
points --;
console.log(points);

// //Comparison operators

console.log (5>3);
console.log (5<3);
console.log (5>=3);
console.log (5===5);
console.log (5==="5");
console.log (5=="5");
console.log (6 !=5);

//Logical operators

const age1 = 20;
const hasId = true;
const isWeekend = false;

console.log( age1> 18 && hasId);
console.log(isWeekend || age1> 60);
console.log(!isWeekend);

// //Truthy and falsy
const username = "";
if(username) 
{ 
    console.log("Welcome", username);}
else
{ console.log("Please type your name");
}

// //Default values: || and ??

const nickName1 = "";
console.log(nickName1 || "Guest");

const stock = 0;
console.log( stock || 10);
console.log( stock ?? 10);

// //Practice Operators

const Number = 17;
const remainder = Number % 5;
console.log(`the remainder is:${remainder}`);   
if (Number % 2 ===0){
    console.log(`the number is even number`)
}
else{
    console.log(`the number is old number `);
}

let score = 0;

console.log("Starting score:", score);

score += 10;
console.log("After adding 10:", score);

score *=2;
console.log("After doubling:", score);

score -=5;
console.log("After removing 5:", score);

// Step 5: Add 1 using ++
score++;
console.log("After adding 1:", score);

let a ="tea";
let b = "coffee";

let temp =a;
 a= b;
 b= temp;
 console.log("a:", a);
 console.log("b:", b);

 let score1 = 0;

// Step 1: Start with 0
console.log("Starting score:", score);

// Step 2: Add 10
score += 10;
console.log("After adding 10:", score);

// Step 3: Double the score
score *=2;
console.log("After doubling:", score);

// Step 4: Remove 5
score -=5;
console.log("After removing 5:", score);

// Step 5: Add 1 using ++
score++;
console.log("After adding 1:", score);


