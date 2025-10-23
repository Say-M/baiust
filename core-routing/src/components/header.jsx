import Link from "./link";

function Header() {
  return (
    <header>
      <h1>Header</h1>
      <nav>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          <li>
            <Link href="/blogs">Blogs</Link>
          </li>
        </ul>
      </nav>
      <button>
        <Link href="/">Login</Link>
      </button>
    </header>
  );
}

export default Header;
