import React, { memo, useCallback, useMemo, useState } from "react";
import Button from "./button";
import Title from "./title";

const MemorizedTitle = memo(Title);
const MemorizedButton = memo(Button);

function MemoCallback() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  console.log("Render MemoCallback Component");

  const handleIncrement = useCallback(() => setCount((prev) => prev + 1), []);
  // const handleIncrement = useCallback(() => setCount(count + 1), [count]);
  const handleDecrement = useCallback(() => setCount((prev) => prev - 1), []);

  const isEven = useMemo(() => {
    let i = 0;
    // while (i < 1000000000) {
    //   i++;
    // }
    return count % 2 === 0;
  }, [count]);

  return (
    <div>
      <Title />
      <p>{count}</p>
      <p>{isEven ? "Even" : "Odd"}</p>
      <Button onClick={handleIncrement}>+</Button>
      <Button onClick={handleDecrement}>-</Button>
      <hr />
      <p>{count2}</p>
      <p>{count2 % 2 === 0 ? "Even" : "Odd"}</p>
      <button onClick={() => setCount2((prev) => prev + 1)}>+</button>
      <button onClick={() => setCount2((prev) => prev - 1)}>-</button>
    </div>
  );
}

export default MemoCallback;
