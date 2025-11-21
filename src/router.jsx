import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layout/AppLayout.jsx";
import Annonce from "./pages/Annonce";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Logement from "./components/Logement/index.jsx";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "annonce", element: <Annonce />,
          children: [
            {
              path: ":id",         
              element: <Logement />,
            },
          ],
        },
      { path: "*", element: <NotFound /> },
    ],
  },
],
  {
	  basename: "/kasa",
  }
);