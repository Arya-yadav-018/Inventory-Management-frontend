import {createBrowserRouter , RouterProvider} from "react-router-dom";
import HomePage from './components/HomePage';
import Signup from './components/Signup';
import Login from "./components/Login";
import Dashboardlayout from "./pages/Dashboardlayout";
import Dashboard from "./pages/Dashboard";
import Vendors from "./pages/Vendors";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import StrockAlert from "./pages/StrockAlert";
import Users from "./pages/Users";
import PurchaseSummary from "./pages/PurchaseSummary";



const router = createBrowserRouter([
     {
      path : "/",
      element : <HomePage/>
     },
     
     {
      path : "/signup",
      element : <Signup/>
     },

     {
      path : "/login",
      element : <Login/>
     },

      {
    path: "/dashboard",
    element: <Dashboardlayout />,
   children: [
      { index: true, element: <Dashboard/> },
      { path: "vendors", element: <Vendors/>},
      { path: "purchases", element: <PurchaseSummary/>},
      { path: "orders", element: <Orders/> },
      { path: "products", element: <Products/> },
      { path: "stockalert", element: <StrockAlert/> },
      { path: "users", element: <Users/> },
    ],
  },
    

])



function App() {
  

  return (
    <div>
       <RouterProvider router={router}/>
    </div>
  )
}

export default App
