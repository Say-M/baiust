import { useContext } from "react";
import { ThemeContext } from "../context/theme";

export default function DarkButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme("dark");
  };
  return <button onClick={toggleTheme}>Dark Theme (Current {theme})</button>;
}
