import { useEffect, useEffectEvent, useState } from "react";

export default function Count() {
  const [count, setCount] = useState(0);

  const showLatestCount = useEffectEvent(() => {
    console.log(count);
  });

  useEffect(() => {
    const id = setInterval(() => {
      showLatestCount();
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <button onClick={() => setCount((prev) => prev - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount((prev) => prev + 1)}>+</button>
    </div>
  );
}
