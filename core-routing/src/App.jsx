import Header from "./components/header";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Blogs from "./pages/blogs";
import { useState, useEffect } from "react";
import SingleBlog from "./pages/blogs/single";

function App() {
  const [pathname, setPathname] = useState(location.pathname);
  useEffect(() => {
    setPathname(location.pathname);
    const handleRouteChange = () => setPathname(location.pathname);

    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  return (
    <>
      <Header />
      {pathname === "/" && <Home />}
      {pathname === "/about" && <About />}
      {pathname === "/contact" && <Contact />}
      {pathname === "/blogs" && <Blogs />}
      {/\/blogs\/.+/gi.test(pathname) && <SingleBlog />}
    </>
  );
}

export default App;
