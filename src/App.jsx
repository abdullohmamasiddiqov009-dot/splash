import React from "react";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "./layouts/Main";
import Home from "./pages/Home";
import Downloads from "./pages/Downloads";
import Likes from "./pages/Likes";
import ErrorPage from "./pages/NotFound";
import NotFound from "./pages/NotFound";

function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Main />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/downs",
          element: <Downloads />,
        },
        {
          path: "/likes",
          element: <Likes />,
        },
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);
  return <RouterProvider router={routers} />;
}

export default App;
