// // ! Blocking
// function cookFood(food) {
//   console.log(`👨‍🍳 Cooking ${food}...`);
//   const start = Date.now();
//   while (Date.now() - start < 3000) {} // Simulate 3 seconds of cooking
//   console.log(`✅ ${food} is ready!`);
// }

// console.log("🍽️ Restaurant opened!");
// cookFood("Burger");
// cookFood("Pasta");
// console.log("🏁 All orders served!");

// // ! Non-blocking
// console.log("🍽️ Restaurant opened!");

// function cookFood(food) {
//   console.log(`👨‍🍳 Cooking ${food}...`);
// }

// function serveDrink(drink) {
//   console.log(`🧾 Order received for ${drink}`);
//   setTimeout(() => {
//     console.log(`🥤 ${drink} is served!`);
//   }, 3000); // takes  3 seconds to prepare
// }

// cookFood("Burger");
// serveDrink("Lemon Juice");

// cookFood("Pasta");

// console.log("🏁 All orders taken!");

// // ! Callback
// function cookFood(food, callback) {
//   console.log(`👨‍🍳 Cooking ${food}...`);
//   setTimeout(() => {
//     console.log(`✅ ${food} is ready!`);
//     callback(); // call waiter when done
//   }, 2000);
// }

// function serveCustomer() {
//   console.log("🍽️ Serving the food to the customer!");
// }

// cookFood("Burger", serveCustomer);
// cookFood("Pasta", serveCustomer);

// ! Callback hell
// console.log("🍽️ Customer arrived and placed an order!");

// // Step 1: Cook Food
// function cookFood(next) {
//   setTimeout(() => {
//     console.log("👨‍🍳 Cooking Burger...");
//     next(); // call next step
//   }, 1000);
// }

// // Step 2: Make Drink
// function makeDrink(next) {
//   setTimeout(() => {
//     console.log("🍹 Making Lemon Juice...");
//     next();
//   }, 1500);
// }

// // Step 3: Prepare Dessert
// function prepareDessert(next) {
//   setTimeout(() => {
//     console.log("🍰 Preparing Dessert...");
//     next();
//   }, 2000);
// }

// // Step 4: Serve Customer
// function serveCustomer() {
//   setTimeout(() => {
//     console.log("✅ All items ready! Serving the customer...");
//   }, 1000);
// }

// // Chain them in order (still callbacks, but readable)
// cookFood(() => {
//   makeDrink(() => {
//     prepareDessert(() => {
//       serveCustomer();
//     });
//   });
// });

// const myPromise = new Promise((resolve, reject) => {
//   const gpa = 4;

//   if (gpa === 5) {
//     resolve("I will build a gaming pc to my brother");
//   } else {
//     reject("Dure gia mor");
//   }
// });

// myPromise
//   .then((value) => console.log(value))
//   .catch((error) => console.log(error));

// const myPromise = (gpa) => {
//   return new Promise((resolve, reject) => {
//     if (gpa === 5) {
//       resolve("I will build a gaming pc to my brother");
//     } else {
//       reject("Dure gia mor");
//     }
//   });
// };

// myPromise(4)
//   .then((value) => console.log(value))
//   .catch((error) => console.log(error));

// ! Promise
// console.log("🍽️ Customer arrived and placed an order!");

// function cookFood() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("👨‍🍳 Cooking Burger...");
//       resolve();
//     }, 1000);
//   });
// }

// function makeDrink() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("🍹 Making Lemon Juice...");
//       resolve();
//     }, 1500);
//   });
// }

// function prepareDessert() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("🍰 Preparing Dessert...");
//       resolve();
//     }, 2000);
//   });
// }

// function serveCustomer() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("✅ All items ready! Serving the customer...");
//       resolve();
//     }, 1000);
//   });
// }

// ! Chain them with .then()
// cookFood()
//   .then(makeDrink)
//   .then(prepareDessert)
//   .then(serveCustomer)
//   .then(() => console.log("🏁 Order completed successfully!"));

// ! async function
// const func = async ()=> {

// }

// async function func() {

// }

// const done = async () => {
//   await cookFood();
//   await makeDrink();
//   await prepareDessert();
//   await serveCustomer();
//   console.log("🏁 Order completed successfully!");
// };

// done();

// fetch("https://jsonplaceholder.typicode.com/postsfsfs")
//   .then((res) => {
//     if (res.ok) return res.json();
//     else throw "Kichu ekta jamela ace";
//   })
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// const dataFetchKorbo = async () => {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/postsfsfsf");
//     if (res.ok) {
//       const data = await res.json();
//       console.log(data);
//     } else {
//       throw "Kichu ekta jamela ace";
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };

// dataFetchKorbo();

// axios
//   .get("https://jsonplaceholder.typicode.com/postsfcsfsd")
//   .then((res) => {
//     console.log(res.data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// const dataFetchKorbo = async () => {
//   try {
//     const res = await axios.get("https://jsonplaceholder.typicode.com/postsfsfsf");

//     console.log(res.data);
//   } catch (error) {
//     console.log(error);
//   }
// };

// dataFetchKorbo();

// fetch("https://jsonplaceholder.typicode.com/posts", {
//   method: "POST",
//   body: JSON.stringify({
//     title: "foo",
//     body: "bar",
//     userId: 1,
//   }),
//   headers: {
//     "Content-type": "application/json; charset=UTF-8",
//   },
// });

// axios
//   .post("https://jsonplaceholder.typicode.com/posts", {
//     title: "foo",
//     body: "bar",
//     userId: 1,
//   })
//   .then((res) => {
//     console.log(res.data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
