const ul = document.querySelector("ul");
const input = document.querySelector("input");
const button = document.querySelector("button");

let friends = ["Rakib", "Akib", "Shihab", "Faria", "Marin"];

friends.sort().forEach((friend) => {
  const li = document.createElement("li");
  li.textContent = friend;
  ul.appendChild(li);
});

button.addEventListener("click", () => {
  friends.push(input.value);
  friends.sort();
  ul.innerHTML = "";
  friends.forEach((friend) => {
    const li = document.createElement("li");
    li.textContent = friend;
    ul.appendChild(li);
  });
  input.value = "";
});
