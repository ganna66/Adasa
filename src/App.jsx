import React from "react";
import Navbar from "./Navbar/Navbar";
import Hero from "./Hero/Hero";
import Explore from "./Explore/Explore";
import Recent from "./Recent/Recent";
import Footer from "./Footer/Footer";
import Blog from "./Blog/Blog";
import About from "./About/About";
import Layout from "./Layout/Layout";
import { createBrowserRouter, RouterProvider } from "react-router";

const route = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Hero /> },
      { path: "home", element: <Hero /> },
      { path: "about", element: <About /> },
      { path: "blog", element: <Blog /> },
      {
        path: "*",
        element: (
          <>
            <div className="bg-white text-dark position-absolute z-3 top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center">
              <h2>Not Found Page 404</h2>
            </div>
          </>
        ),
      },
    ],
  },
]);
function App() {
  return (
    <>
      <RouterProvider router={route} />
    </>
  );
}

export default App;
