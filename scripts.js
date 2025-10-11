// const obj = { a: 10, b: 20 };

// console.log(this);

// const kichuEkta = function (a, b) {
//   this.a = a;
//   this.b = b;

//   console.log(this);
// };

// const obj = new kichuEkta(10, 20);

// console.log(obj);

// const array = [1, 2, 3, 4];
// const array2 = [];

// array.forEach((item, index, arr) => {
//   array2.push(item + 1);
// });

// console.log(array2);

// const array = [1, 2, 3, 4];

// const array2 = array.map((item) => {
//   return item + 1;
// });

// const array = [1, 2, 3, 4];

// const array2 = [];

// array.forEach((item) => {
//   if (item > 2) array2.push(item);
// });

// console.log(array2);

// const array = [1, 2, 3, 4];

// const array2 = array.filter((item) => {
//   if (item > 2) return item;
// });

// console.log(array2);

// const obj = { a: 10, b: 20 };

// for (let key in obj) {
//   console.log(obj[key]);
// }

// const accordionHeaders = document.querySelectorAll(".accordion-header");

// accordionHeaders.forEach((accordionHeader) => {
//   accordionHeader.addEventListener("click", () => {
//     const actualHeight = accordionHeader.nextElementSibling.clientHeight;
//     const scrollHeight = accordionHeader.nextElementSibling.scrollHeight;

//     if (actualHeight === 0) {
//       accordionHeader.nextElementSibling.setAttribute(
//         "style",
//         `height: ${scrollHeight}px`
//       );
//     } else {
//       accordionHeader.nextElementSibling.setAttribute("style", `height: 0px`);
//     }
//   });
// });

const inputElement = document.getElementById("task-input");
const addBtnElement = document.getElementById("add-btn");
const tasksElement = document.getElementById("tasks");

addBtnElement.onclick = () => {
  const task = inputElement.value;

  const li = document.createElement("li");
  li.textContent = task;

  tasksElement.prepend(li);
  inputElement.value = "";
};
