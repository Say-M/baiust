import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./layouts/root-layout";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import BlogsPage from "./pages/blogs";
import SingleBlogPage from "./pages/blogs/single";
import "./index.css";

const Loading = () => {
  return <p>Fetching ...</p>;
};

const router = createBrowserRouter([
  {
    path: "/",
    // element: <RootLayout />,
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "blogs",
        children: [
          {
            index: true,
            loader: async () => {
              await new Promise((res) => setTimeout(res, 1000));
              const res = await fetch(
                "https://jsonplaceholder.typicode.com/posts"
              );
              const data = await res.json();

              return data;
            },
            element: <BlogsPage />,
            hydrateFallbackElement: <Loading />,
            // HydrateFallback: Loading,
          },
          {
            path: ":id",
            loader: async ({ params: { id } }) => {
              await new Promise((res) => setTimeout(res, 1000));
              const res = await fetch(
                `https://jsonplaceholder.typicode.com/posts/${id}`
              );
              const data = await res.json();
              return data;
            },
            Component: SingleBlogPage,
            hydrateFallbackElement: <Loading />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
