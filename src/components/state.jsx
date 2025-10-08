import {useState} from "react";

function State() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };
  return (
    <>
      <p>{count}</p>
      <button onClick={handleIncrement}>Increment</button>
    </>
  );
}

export default State;
