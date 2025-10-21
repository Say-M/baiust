import { useContext } from "react";
import P from "./components/p";
import ThemeButton from "./components/theme-button";
import User from "./components/user";
import { ThemeContext } from "./context/theme";
import Effect from "./components/Effect";
import Count from "./components/count";

function App() {
  // const { theme } = useContext(ThemeContext);

  return (
    // <div
    //   style={{
    //     backgroundColor: theme === "light" ? "lightblue" : "black",
    //     color: theme === "light" ? "black" : "white",
    //   }}
    // >
    //   <P>Today we will learn context api, useEffect, useEffectEvent</P>
    //   <User />
    //   <ThemeButton />
    // </div>\
    <>
      <Effect />
      {/* <Count /> */}
    </>
  );
}

export default App;
