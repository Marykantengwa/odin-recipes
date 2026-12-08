// Variables and data types practical

let name ="Mary";
let age = 30;
console.log("my name is " +name+ " I am " + age + " Years old");

const country = "RWANDA";
let income = 50000;
let balance = income + 70000;
console.log("My country is " +country+ " and my income is " +income+ " the balance on my account is " + balance);

// Strings and template literals

//old method join by using  +

const firstName = "Alice";
const city = 'huye';
console.log("my name is " + firstName +  " and my place of birth is " + city);

// join by using backticks

const secondName = "Mutesi";
let region = "south";
console.log(`My second name is ${secondName} and My region of birth is ${region}`);

const nickName = "Beza"
let netSalary = 200000;
console.log(`Dear @ ${nickName} your monthly Net Salary is ${netSalary}`);

let x = "Him";
let y = 30;
console.log(`I have been waiting  ${x} more than ${30} minutes`);


//MINI PROJECT 1.1
//Mobile money receipt

const sender = "Aline";
const Receiver = "Eric";
let amount = 20000;
const fee = 100;
let total = amount + fee;
console.log(`

      OUTPUT
----- RECEIPT -----

From: ${sender}
To: ${Receiver}
Amount: ${amount}
fee: ${sender}
Total: ${total}`)

// MINI PROJECT 1.2
// My profile card

const name2 = "Mary";
let role ="IT Officer";
let favourite_language ="Javascript";
let yearsOFexperince = 5;
let isAvailable = true;
// printing the profile

console.log(`

==============================
     MY PROFILE 
==============================

Name: ${name2}
Role: ${role}
Favourite language: ${favourite_language}
Years OF experince: ${yearsOFexperince} YEARS
Available: ${isAvailable} 

Printing the type of every variable
=============================`
);

// Printing the type of every variable

console.log("Name:", typeof name2);
console.log("Role:", typeof role);
console.log("Favourite Language:", typeof favourite_language);
console.log("Years of Experience:", typeof yearsOFexperince);
console.log("Is Available:", typeof isAvailable);




























