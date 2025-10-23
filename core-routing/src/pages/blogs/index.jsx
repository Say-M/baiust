import React from "react";
import Link from "../../components/link";

function Blogs() {
  return (
    <main>
      <h1>Blogs</h1>
      <p>Welcome to the blogs page</p>
      <ul>
        <li>
          <Link href="/blogs/1">Blog 1</Link>
        </li>
        <li>
          <Link href="/blogs/2">Blog 2</Link>
        </li>
        <li>
          <Link href="/blogs/3">Blog 3</Link>
        </li>
      </ul>
    </main>
  );
}

export default Blogs;
