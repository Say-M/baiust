import { Link, useLoaderData } from "react-router";

export default function BlogsPage() {
  const blogs = useLoaderData();

  return (
    <main>
      <h1>Blogs page</h1>
      <p>Welcome to blogs page</p>
      {blogs?.map((blog) => (
        <Link
          className="article-wrapper"
          key={blog?.id}
          to={`/blogs/${blog?.id}`}
        >
          <article>
            <h3>{blog?.title}</h3>
            <p>{blog?.body}</p>
          </article>
        </Link>
      ))}
    </main>
  );
}
