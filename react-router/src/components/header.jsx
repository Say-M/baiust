import { NavLink } from "react-router";

function Header() {
  return (
    <header>
      <h1>Logo</h1>
      <nav>
        <ul>
          <li>
            <NavLink
              to="/"
              //   className={({ isActive }) => (isActive ? "kichuEkta" : "")}
              style={({ isActive }) => ({
                color: isActive ? "red" : "white",
              })}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              //   className={({ isActive }) => (isActive ? "kichuEkta" : "")}
              style={({ isActive }) => ({
                color: isActive ? "red" : "white",
              })}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blogs"
              end
              //   className={({ isActive }) => (isActive ? "kichuEkta" : "")}
              style={({ isActive }) => ({
                color: isActive ? "red" : "white",
              })}
            >
              Blogs
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
