import { useState, memo } from "react";
import Title from "./title";
import Button from "./button";

const MemorizedTitle = memo(Title);

function Memo() {
  const [color, setColor] = useState(0);
  console.log("Rendering memo component");

  return (
    <div>
      <MemorizedTitle />
      <Button />
      <p>Color is {color}</p>
      <input type="color" onChange={(e) => setColor(e.target.value)} />
    </div>
  );
}

export default Memo;
