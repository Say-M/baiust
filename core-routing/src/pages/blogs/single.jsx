import { useState, useEffect } from "react";

function SingleBlog() {
  const [id, setId] = useState(null);
  useEffect(() => {
    const id = location.pathname.split("/").pop();
    setId(id);
  }, [location.pathname]);

  return (
    <main>
      <h1>Single Blog</h1>
      <p>Blog ID: {id}</p>
    </main>
  );
}

export default SingleBlog;
