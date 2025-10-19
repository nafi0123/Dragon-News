import { createBrowserRouter } from "react-router";
import Header from "../Components/Header/Header";
import Homelayouts from "../layouts/Homelayouts";
import Home from "../pages/Home/Home";
import CategoryNews from "../pages/CategoryNews/CategoryNews";
import LogIN from "../pages/LogIN/LogIN";
import Register from "../pages/Register/Register";
import AuthLayout from "../layouts/AuthLayout";
import NewsDetailsCard from "../Components/NewsDetailsCard/NewsDetailsCard";
import NewsDetails from "../pages/NewsDetails/NewsDetails";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../pages/Loading/Loading";
import About from "../Components/About/About";
import Career from "../Components/Career/Career";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Homelayouts,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/category/:id",
        loader: () => fetch("/news.json"),
        Component: CategoryNews,
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/career",
        Component: Career,
      },
    ],
  },
  {
    path: "/news-details/:id",
    element: (
      <PrivateRoute>
        <NewsDetails></NewsDetails>
      </PrivateRoute>
    ),

    loader: () => fetch("/news.json"),
    hydrateFallbackElement: <Loading></Loading>,
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "/auth/login", Component: LogIN },
      { path: "/auth/register", Component: Register },
    ],
  },
]);

export default router;
