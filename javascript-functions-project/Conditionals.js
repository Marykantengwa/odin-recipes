const balance1 = 4000;
const price = 6000;
if (price >= balance1 ){
console.log("payment accepted");
}
else{
console.log("add more money");
}

const marks = 60;
let grade;
if (marks >= 80){
    grade = "A"
}
    else if(marks >= 70){
        grade ="B"
    }
    else if(marks >= 60){
        grade ="c"
    }
    else if(marks >= 50){
        grade ="D"
    }
    else {
        grade ="you have failed" 
    }
    console.log(grade);

    const numb = 10;
    let resul;
    if(numb>0){
        resul="posive";
    }
        else if (numb<0){
      resul ="negative"
        }
        else {
            resul="zero"
        }
       console.log(resul)
       
       const hour = 24;
       const isHoliday = false;

       if (hour>= 8 && hour< 17 && !isHoliday ){
         console.log("the office is open");
       }
       else {
        console.log("The office is closed");
       }

       const name3 = "kantengwa";
 console.log(name3.toUpperCase)
 console.log(name3[0].toUpperCase()+name3.slice(1).toLowerCase);

  // Switch statement
let day = 3;
let name4;

switch (day) {
    case 1:
        name4 = "Monday";
        break;

    case 2:
        name4 = "Tuesday";
        break;

    case 3:
        name4 = "Wednesday";
        break;

    case 6:
    case 7:
        name4 = "Weekend";
        break;

    default:
        name4 = "Another day";
}

console.log(name4);