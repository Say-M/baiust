import React from "react";

function Button({ children, ...props }) {
  console.log("Rendering button component");

  return <button {...props}>{children}</button>;
}

export default Button;
