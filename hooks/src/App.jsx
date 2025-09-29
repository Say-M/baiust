import { useState } from "react";

function App() {
  let [age, setAge] = useState(15);

  return (
    <>
      <h1>Age is {age}</h1>
      <button
        onClick={() => {
          // age++;
          // setAge(age);
          setAge((prev) => {
            prev += 5;
            return prev;
          });
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          // age--;
          // setAge(age);
          setAge((prev) => {
            prev -= 5;
            return prev;
          });
        }}
      >
        Decrement
      </button>
      <p>
        You are a{" "}
        {age < 18 ? (age < 6 ? "Baby" : "Child") : age > 40 ? "Old" : "Adult"}
      </p>

      {/* {age < 18 ? (
        age < 6 ? (
          <p>You are a baby</p>
        ) : (
          <p>You are a child</p>
        )
      ) : age > 40 ? (
        <p>You are a old</p>
      ) : (
        <p>You are a Adult</p>
      )} */}
    </>
  );
}

export default App;
