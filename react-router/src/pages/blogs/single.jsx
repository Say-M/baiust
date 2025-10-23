import { useLoaderData } from "react-router";

export default function SingleBlogPage() {
  const blog = useLoaderData();

  return (
    <main>
      <h1>{blog?.title}</h1>
      <p>{blog?.body}</p>
    </main>
  );
}
