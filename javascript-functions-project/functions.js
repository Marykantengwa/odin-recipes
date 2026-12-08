     
//functions

function greet (){
    console.log("muraho, Ninja's");
}
greet()
greet()

function greet1(name,city){
    console.log(`hello ${name},from ${city}`);
}
greet1("Aline","Musanze")
greet1("Mary","Gasabo")

function add(a,b){
    return a+b;
}
const total = add(100,200);
console.log(total)
console.log (add(1,2) * 10);

function check (age){
    if(age< 18) 
    return "To yaoung";
    return "welcome";
    }
console.log("never runs")
console.log(check (15))

function sayHello(){
    console.log("Hello world");
}
sayHello()
sayHello()

function greet(name) {
    return "Good morning, " + name;
}

console.log(greet("Mary"));

function square(n){
    return n*n;
}
function cube(n){
    return n*n*n;
}
console.log(square(3)+ cube(2));

function isEven(n){
    if(n % 2 ===0){
 return true;
    } return false;
}
console.log(isEven(10))
console.log(isEven(13))

function area(width,height){
 return width * height;
}
console.log(area(10,15))
console.log(area(12,15))

const area1= (width,height) => width * height;
 console.log(area1(12,18));

function fullName(first,last){
    return first + " " + last.toUpperCase();
}
console.log(fullName("mary", "kantengwa"));


function celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}

// Convert 30 Celsius to Fahrenheit
let fahrenheit = celsiusToFahrenheit(30);

// Convert back to Celsius
let celsius = fahrenheitToCelsius(fahrenheit);

console.log(fahrenheit);
console.log(celsius);



let password= "mary"
function checkin(checkPassword){
    
    if(checkPassword==password){
        console.log(`welcome ${password}`);
    }
else {
    console.log(`you are not allowed to enter`);
}
}
checkin("mary")

//Define, then call

function greet() {
    console.log("Muraho Ninja!");
}
greet(); // First call
greet(); // Second call
greet(); // Third call

//Parameters and arguments
function student(firstname,lastname){
    console.log(`This student is called ${firstname}, and his lastname is ${lastname}`)
}
student("manzi","Brain")

// //return: sending a value back

function sub(a,b){
    return b-a;
}
const final = sub(20,80);
console.log(final);
console.log(sub(4,8)*40);

function check(marks){ 
    if(marks>= 70);
    return "you passed this exam";
}

//Function Part2 

const action = function(){
    console.log("I am now doing function part2.");
}
action();

const action1 = function() {
    console.log("Hello! I am learning JavaScript.");
};

action();

const action2 = function() {
    console.log("Hello! I am learning JavaScript.");

}
action(5);

function double(number){
    return number*2  
}
const action3 = double  
console.log(`the result from double is ${action(5)}`)
console.log(`the result from double is ${action(10)}`)
console.log(`the result from double is ${action(7)}`)

//call back function

function withdrowMoney(callback){
    console.log("WithdrowMoney");

    callback();
}
    function getMoney(){
        console.log("your money is ready!");
    }
  withdrowMoney(getMoney)

  function calculatePrice(price,callback) {
  const total = price * 2;

    console.log("calculating price...");

callback(total);
}
function showTotal(amount) {
    console.log("total price is " + amount)
}
calculatePrice(2000, showTotal);

// Higher-order functions

function repeatAction(times, action) {
    for (let i = 1; i <= times; i++) {
        action(i);
    }
}

const action5 = function(number) {
    console.log("I am learning JavaScript! Number:", number);
};

repeatAction(3, action);

function runTwice(fn) {
    fn();
    fn();
}

runTwice(() => console.log("Ninja!"));


function calculate(a, b, operation) {
    return operation(a, b);
}
console.log(calculate(10, 5, (a, b) => a + b));

console.log(calculate(10, 5, (a, b) => a - b));

console.log(calculate(10, 5, (a, b) => a * b));

console.log(calculate(10, 5, (a, b) => a / b));

console.log(calculate(10, 5, (a,b) => a + b));



