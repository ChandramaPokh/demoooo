
    // console.log("hello print world");
    // var myName = "chandrama pokhrel";
    // var myage = 20;
    // console.log(myName);
    // var myNames = "diyana";
    // console.log(myNames);
    // console.log(typeof myNames);
    // var nUmber = "4";
    // console.log(nUmber);
    // console.log(typeof +nUmber);
    // var herName = null;
    // console.log(herName);
    // console.log(typeof herName);
    // var myColor = null;
    // console.log(typeof + myColor);
    // if (myColor) {
    //     console.log('this is a truth value');
    // } else {
    //     console.log('this is a falsy value');
    // }
    // var nUmber ="chandrama";
    // console.log(nUmber);
    // console.log(parseInt(nUmber));
    // console.log(parseInt("xyz"));
    // console.log(isNaN("345"));
    // let num = "234";
    // console.log(Number(num));
    // console.log(false - true);
    // let xyx = 30;
    // let sum = num + " " + xyx;
    // console.log(sum);
    // let x = "chandrama";
    // let x = 22.22
    // let y = 34.44;
    //  let product = x+y;

    // console.log(product .toFixed(4));
    // console.log("chandrama"== "3");
    // let x= 8;
    // let y = 8;
    // if (x>=y) {
    //     console.log("both are equal");
        
    // }
    // else{
    //     console.log("they are not equal");
    // // }
    // let x= 8;
    // let y = 4;
    //  console.log(x != y);
    // var csaEE = true;
    // console.log(!csaEE);
    // let age = 13;
    // let hasDrivinglicense = 1;
    // if (age>=18 && hasDrivinglicense==true ) {
    //     console.log("eligible for driving");
        
        
    // } else {
    //     console.log("not eligible");
        
    // }
//     var age = 20;
//    var result = (age> 18 || age == 18) ? "yes" : "NO";
//    console.log(result);
// var score = 100;
// var result = (score>=60)?"pass":"fail";
// console.log(result);
// console.log("4" - 55);
// console.log(1 > 0);
// console.log("10" + 10 + 20);
// var age = 30;
// if(age == 20){
// console.log("he is older");
// }
// else if(age == 30) {
// console.log("he is younger");}

// a code to display different messages
// var age = 17;
// var citizenship = true;
// var registered = true;
// if(age>=18){

//     if(citizenship){
//         if(registered){
//             console.log("you are eligibble to vote");
//         }else{
//             console.log("you cant vote due to registration");
//         }

//     }else{
//         console.log("you cant vote due to citizenship");

//     }
// }else{
//     console.log("you are underage");
    
// }
// ecma script 2015
// the difference between let and const  :
// let myName = "chandrama";
// myName = "pokhrel";
// console.log(myName);
// console.log(myName);
// let myName = "chandrama pokhrel";

// myName = "pujan pokhrel";
// console.log(myName);
// if(true){
//     let Name = "pappa";
//     console.log(Name);
// }
// console.log(Name);
// just like here let is only limited to a particular scope
// but if you change  the let to var you'll see var is not limited to a scope:
// if(true){
//     var Name = "pappa";
//     console.log(Name);
// }
// console.log(Name);

// ecma script js
// let firstName = "chandrama";
// let lastName = "pokhrel";
// let fullName = `${firstName} ${lastName}`;
// let firstname = "chandrama";
// let lastname = "pokhrel";
// let fullname = ` ${firstname} ${lastname}`;
// console.log(fullname);
// console.log(fullName);
// let i = 1;
// let num = 5;
// while(i<=10){
//     let result =i*5;
//     console.log(num + "X" + i + "=" + result);
//     i++;
// // }
// let i =0;
// let num= 6;
// while(i<=12){
//     let result = num*i;
//     console.log(num + "X" + i + "=" + result);
//     i++;
// }
// let i = 1;
// let num = 5;
// while(i<=10){
//     let answer = i * num;
//     let tb = `${num} X ${i} = ${answer}`;
//     console.log(tb);
//     i++;
// } 
// let i = 1;
// let num = 10;
// while(i<=10){
//  let answer = i * num;
//  let tb = `${num} X ${i} = ${answer}`;
//  console.log(tb);
//  i++;
// }

// one simple example of string interpolation is :
// let age = 20;
// let sentence = `i am ${age} years old`;
// console.log(sentence);
// let ages = 80;
// console.log(`i am ${ages} years old`);

// you can also  write multiline strings through template literals :
// let multilineString =`hey there.
// my name is chandrama pokhrel
// i  live in gulmi.`;
// console.log(multilineString);
// let multilineStrings = `hey there 
// i cant hear you for shit.
// please speak louder`;
// console.log(multilineStrings);

// function sum(a, b){
//     return a+b;
// }
// console.log(sum(23,44));

// default parameters example :
// function prod(a, b=10){
//     return a*b;
// }
// console.log(prod(34));
// console.log(prod(23,33));
// if there is only one parameter :
// const sum= (a,b)=> a + b;

// console.log(sum(33,44));
 
// const product = (a,b)=> a*b;
// console.log(product(45,5));
// if there are no parameters :
// greet = ()=>console.log("hello world!");
// greet();
// greet = ()=> console.log("please welcome here");
// greet();

// let i = 1;
// let j=1;
// for (let i = 1; i <=5; i++){
//     var pattern= "";
//    for(j=1; j<=i; j++){
//     pattern = pattern + " "+ j;
    
// }
// console.log(pattern);
// }
 
// write a javascript function calculatr that takes two number and an operator as a parameters and returns the result of the operation. the function should support addition, subtraction, multiplicatioon and division.

// function calculator(a,b,operator){
// let result;
// switch(operator){
// case "+":
//     return a+b;

//     case "-":
//     return a-b;

//     case "*":
//         return a*b;

//      case "/":
//         return a/b;

//      default:
//         return "enter another  operator, this is not found";   
//     }
// }
// // calculator(23,33,+);
// console.log(calculator(23,34,"+"));
// console.log(calculator(23,34,"-"));
// console.log(calculator(23,34,"%"));

// revising 
// const calculator = (a,b,operator)=>{
//     let  result;
//     switch(operator){
//         case "+":
//             return a+b;
//             case "-":
//                 return a-b;
//                 default:
//                     console.log("type another operator");

//     }
// }
// console.log(calculator(22,11,"+"));


// now same question with fat arrow function:
 
// const calculator = (a,b,operator)=>{
// let result;
// switch(operator){
// case "+":
//     return a+b;

//     case "-":
//     return a-b;

//     case "*":
//         return a*b;

//      case "/":
//         return a/b;

//      default:
//         return "enter another  operator, this is not found";   
//     }
// }
// // calculator(23,33,+);
// console.log(calculator(23,34,"+"));
// console.log(calculator(23,34,"-"));
// console.log(calculator(23,34,"%"));
// let stringsss = "chadrama pokhrel";
// console.log(stringsss[6]);


// create a function to check whether the entered string is palindrome or not:

// const isPalindrome = (str)=>{
//     let reverse ="";
//     for (let i = str.length-1; i >=0; i--) {
        
//         reverse = reverse + str[i];
        
//     }
//     if(str === reverse){
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// const str = prompt("Enter a string:");
// let reverse = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   reverse += str[i];
// }

// if (str === reverse) {
//   console.log("Yes, it's a palindrome!");
// } else {
//   console.log("No, it's not a palindrome.");
// // }
// let myname = "chandrama";
// console.log(myname);

// console.log(isPalindrome("chandrama pokhrel"));
// console.log(isPalindrome("hari sita geeta"));
// console.log(isPalindrome("rar"));
        
        
// let arr = [];
// console.log(typeof(arr));
// let array = ["chandrama", "pokhrel","sushil"];
// console.log(array);
// console.log(array[1]);
// console.log(array[0]);
// console.log(array[2]);
// function helloword(){
//     console.log("hello world");
//     console.log("hello world");
// }
// helloword();
// function greet(name){
//     console.log(`hello my name is ${name}`);

// }
// greet("alice");
// function prod(a, b){
//     return a*b;

// }
// let c = prod(22,22);
// console.log(c);
// const add=(a,b)=> a+b;
// console.log(add(3,4));
// function add(a,b){
//     return a+b;
// }
// console.log(add(34,43));
// const divide = (a,b)=>{
//     if(b==0)
//         return "cannot divide by zero";
//     else 
//     return a/b;
// }
// console.log(divide(2,2));
// (function (){
//     console.log("iife executed");
// })
// ();
//  for(let item of fruits){
    //     console.log(item);
    //  }
//     let fruits = ["chandrama", "pokhrel","sushil"];
//  for(let item = 0; item < fruits.length; item++)
//  {
//     console.log(fruits[item]);
//  }
// for of loop
// let fruits = ["mango","orange","banana","grapes"];
// for(let item of fruits){
//     console.log(item);
// }
// for(let item in fruits){
//     console.log(item);
// }
// fruits.forEach((curElem,index,arr) => {
//     console.log(`${curElem}`);
// })
// const myMapArr = fruits.map((curElem, index, arr) =>{
//     return ` my fav fruit is ${curElem}`;
// })
// console.log(myMapArr);
// console.log(fruits);
// let numbers=[1,2,3,4];
// numbers.map((curElem,index,arr)=>
// {
//     console.log(2*curElem);
// })
// let numbers=[1,2,3,4];
// const numb = numbers.map((curElem,index,arr)=>{
//     return `${curElem*2}`;
// })
// console.log(numb);
// let fruitss = ["mango", "orange","pineapple"];
// const fruits= fruitss.map((curElem,index,arr)=>{
    // return`${curElem}`;
    // })
// console.log(fruits);

// const size = (a,b)=>{
    //     return a+b;
    // }
// let result=size(2,3);
// console.log(result);
// function multiplication(a,b){
//     return a*b;
// }
// let y= multiplication(4,4);
// console.log(y);


// arrays ::

// console.log(fruitss.at(-1));
// let fruitss = ["mango", "orange","pineapple"];
// fruitss.push("chandrama");
// const nn = fruitss.map((curElem,index,arr) =>{
//     console.log(curElem);
// })

    // const months = ["january","feb","march","april"];
    // months.push("chandrama");
    // const m= months.map((curElem,index,arr)=>{
    //     return`${curElem}`;
    // }
    // )
    // console.log(m);
// let elements = [1,2,3,4,5];
// const ee = elements.map((curElem, index, arr)=>{
// if(curElem%2==0){
//     return curElem*curElem
// }
// }
// ).filter((curElem)=>curElem!=undefined)
// console.log(ee);
// let names = ["chandrama","sushil","pujan","kusum"];
// const ee=names.map((curElem,index,arr)=>{
//     console.log(`Mr ${curElem}`);
// })
// let names = ["jaybir","bhanu","lalu","kalu"];
// const na=names.map((curElem)=>{`Mr ${curElem}`})
// console.log(na);

// code to return the total price of theproducts in shopping cart:
// let productprice = [234,475,334,327];
// const totalprice = productprice.reduce((accum,curElem,index,arr)=>{
//     return accum+curElem;
// },0)
// console.log(totalprice);

// CODE TO RETURN PRICE GREATER THAN 50;
// let difprices = [2334,4455,343,23,45,0];
// const finalprice = difprices.map((curElem,index,arr)=>{
//     // return accum + curElem;
//     if(curElem>=50){
//         return curElem;
//     }
// }).filter((curElem)=>curElem!=undefined)
// console.log(finalprice);

// code to convert a string to an array and return the inndex number of characters
// let stringss = "chandrama pokhrel";
// // console.log(stringss.length);
// let strrarr = Array.from(stringss);
// let name = strrarr.map((curElem,index)=>{
//    return `${curElem} - ${index}`;
// })
// console.log(name);

//code to only print the even numbers from an array using filter method
// let num = [2,34,5,1,2,45];
// const evennumb = num.filter(function(curElem){
//     return curElem%2==0;
// })
// console.log(evennumb);
// const evennu = num.filter((curElem,index,arr)=>{
//     // return curElem%2 ==0;
//     return (curElem * 4);
// });
// console.log(evennu);
// const arr = [1, 2, 3, 4];

// This works — filters even numbers
// const result = arr.filter(num => num % 2 === 0);
// console.log(result); // [2, 4]

// dates
// var currentDate = new Date();
// console.log(currentDate);
// var date = new Date();
// date.setDate(15);
// date.setFullyear(2025);
// console.log(date);
//code to convert a string to an array
// let name = "sushil";
// let result = Array.from(name);
// // console.log(result);
// let nn = result.filter((curElem)=>{
//     return curElem =="s";
// })
// console.log(nn);

// search method
// let strr = "hello world, this is my first javasvript program bla bla";
// let result = strr.search("world");
// console.log(result);
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     greet() {
//         return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
//     }
// }
// console.log(Person.name);
// let person = {
//     name: "John",
//     age: 30,
//     greet: function() {
//         return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
//     }
// };
// console.log(person.name);
// console.log(person.age);
// console.log(person.greet());
// math

// console.log(Math.min(3,4,5,6,31,1));
// console.log(Math.random())
// console.log(Math.E);
// console.log(parseInt("xyz"));
// console.log((Math.PI).toFixed(2));

// let x = parseFloat("apple");

// console.log(x);           // NaN
// console.log(isNaN(x));    // true


// xxx
    