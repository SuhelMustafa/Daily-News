import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../pages/Home/Home";
import CategoryNews from "../pages/CategoryNews/CategoryNews";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import AuthLayout from "../Layouts/AuthLayout";
import NewsDetails from "../pages/NewsDetails";
import PrivateRoute from "../provider/PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path:"",
        Component: Home
      },
      {
        path:"/category/:id",
        Component: CategoryNews,
        loader: () => fetch("/news.json")
      }
    ]
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children:[
      {
        path: "/auth/login",
        Component: Login
      },
      {
        path: "/auth/register",
        Component: Register
      }
    ]
  },

  {
    path: "/news-details/:id",
    element: <PrivateRoute>
      <NewsDetails/>
    </PrivateRoute>,
    loader: () => fetch("/news.json")
  }
]);

export default router;
 