import { Outlet } from "react-router";
import Header from "../components/header";

function RootLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default RootLayout;
