
// Object Literals

// const Product = {
//     name: "Parker Jotter ball pen",
//     colour : "Black",
//     rating: 4,
//     Price : 299,
//     isDealAvailable : true,
//     Discount : "5% off"
// };
// console.log(Product);
// const Profile={
//     Name : "Anjali Nagarkare",
//     isFollow: true,
//     ismsg: false,
//     Followers: 1200,
//     Following: 180,
//     Posts: 75,
//     email : "Anjali.Nagarkare@gmail.com",
// };
// console.log(Profile);

// Arithmetic Operators

// let a= 10;
// let b= 20;
// console.log ("a=",a, "b=",b);
// console.log("a+b=",a+b);
// console.log("a-b=",a-b);
// console.log("a*b=",a*b);
// console.log("a/b=",a/b);


// Assignment Operators

// let a= 10;
// let b= 20;
// console.log ("a=",a, "b=",b);
// console.log(a+=3);
// console.log(a=+6 );

//comparision Operators

// let a= 10;
// let b= "10";
// console.log(a!==b);


// Logical Operators

// let a= 10;
// let b = 30 ;
// let c = 20;
// let cond1 = a>b;
// let cond2 = b>c;
// console.log(cond1||cond2);

//conditional  statements

// let age = 30;
// if (age >18){
//     console.log("adult");
// }
// else{
//     console.log("not adult");
// }
// let mode = "light";
// let color;
// if(mode==="dark"){
//     color="black";
// }
// if (mode==="light"){
//     color="white";
// }
// console.log(color);

// let a = 31;
// if (a%2===0){
//     console.log("even number");
// }else{
//     console.log("odd number");
// }

// JS Problems 

//Problem 1: Check whether a number is a multiple of 5 or not

// let number  = prompt("Enter a Number ");
// console.log(number);
// if (number%5===0){
//     console.log(number , "= number is multiple of 5")
// }
// else {
//     console.log(number , "= not multiple of 5")
// }

//Problem 2: Find the grade of a student based on marks obtained

let marks = prompt("Enter your marks:");
let grades;

if (marks >=80 && marks <=100){
    grades = "A";
}else if (marks >=60 && marks <80){
    grades = "B";
}else if (marks >=40 && marks <60){
    grades = "C";
}else{
    grades = "D";
}
console.log(grades);