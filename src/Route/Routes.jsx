import { createBrowserRouter } from "react-router";
import RootLayouts from "../RootLayouts/RootLayouts";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Dashboard from "../Dashboard/Dashboard";
import MainDeshboard from "../Pages/MainDashboard/MainDashboard";
import MainDashboard from "../Pages/MainDashboard/MainDashboard";






const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayouts></RootLayouts>,
    children:[
        {
            path: '/',
            Component: Home,
        },
        {
            path: '/login',
            Component: Login,
        },
        {
            path: 'signup',
            Component: Register
        }
    ]
  },
  {
    path: '/dashboard',
    Component: Dashboard,
    children: [
        {
            path: '/dashboard',
            Component: MainDashboard
        }

    ]
  }
]);

export default router;