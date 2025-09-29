// var a = 10;
// let b = 20;
// const c = 30;

// console.log({ a, b, c });

// a = 40;
// b = 50;
// c = 60;

// console.log({ a, b, c });

// const a = [1, 2, 3, 4, 5];
// const b = a;
// const b = [...a];

// b.push(6);

// console.log({ a, b });

// function func(a, b) {
//   console.log(a + b);
// }

// func(10, 20);

// function func2(a, ...args) {
//   let sum = a;
//   for (let i = 0; i < args.length; i++) {
//     sum += args[i];
//   }
//   console.log(sum);
// }

// func2(10, 20, 30, 40, 50);

// const name = "Rakib";
// const age = 20;

// const user = {
//   name,
//   age,
// };

// const profile = {
//   ...user,
//   name: "Rakibul",
//   city: "Dhaka",
//   country: "Bangladesh",
// };

// console.log({ profile });

// const arrowFunction = (a, b) => {
//   console.log(a + b);
// };

// arrowFunction(10, 20);

// const arrowFunction = (a, b) => console.log(a + b);
// arrowFunction(10, 20);

// const returnFunction = () => {
//   let a = 10;
//   console.log(a);
//   return "Hello";

//   //   let b = 20;
//   //   console.log(b);
// };

// console.log(returnFunction());

// const user = ["Rakib", 20];

// // console.log({
// //   name: user[0],
// //   age: user[1],
// // });

// const [name, age] = user;

// console.log({ name, age });

// const user = ["Rakib", 20, ["Dhaka", "Bangladesh"]];

// // const [name, age, address] = user;
// // console.log({ name, age, address });

// // const [city, country] = address;

// // console.log({ name, age, city, country });

// const [name, age, [city, country]] = user;

// console.log({ name, age, city, country });

// const user = {
//   age: 20,
//   name: "Rakib",
// };

// const { name, age } = user;

// console.log({ name, age });

// const user = {
//   age: 20,
//   name: "Rakib",
//   address: {
//     city: "Dhaka",
//     country: "Bangladesh",
//   },
// };

// const { name, age, address } = user;

// console.log({ name, age, address });

// const { city, country } = address;

// console.log({ name, age, city, country });

// const {
//   name,
//   age,
//   address: { city, country },
// } = user;

// console.log({ name, age, city, country });

// const user = ["Rakib", 20, ["Dhaka", "Bangladesh", [1, 2]]];

// const [name, age, [city, country, [a, b]]] = user;

// console.log({ name, age, city, country, a, b });

// const user = [
//   "Rakib",
//   20,
//   {
//     city: "Dhaka",
//     country: "Bangladesh",
//   },
// ];

// const [name, age, { city, country }] = user;

// console.log({ name, age, city, country });

// const user = {
//   info: ["Rakib", 20],
//   city: "Dhaka",
//   country: "Bangladesh",
// };

// const {
//   city: city2,
//   country,
//   info: [name, age],
// } = user;

// console.log({ name, age, city2, country });

// const hook = [0, function () {}];

// console.log(hook);

// (function () {
//   console.log("IIFE Normal Function");
// })();
// (() => {
//   console.log("IIFE Arrow Function");
// })();

let age = 19;
if (age < 18) console.log("Child");
else {
  console.log("Adult");
  console.log("Adult");
}
age < 18 ? console.log("Child") : console.log("Adult");
