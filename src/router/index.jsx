import {
    createBrowserRouter,
    Navigate,
    RouterProvider,
  } from "react-router-dom";
import Home from "../pages/Home";
import Layout from "../pages/layout/layout.jsx"; // Layout is cpital letter
import Search from "../pages/Search.jsx";
import BookForm from "../pages/BookForm.jsx"; // Layout is cpital letter
import BookDetail from "../pages/BookDetail.jsx";
import Register from "../pages/Register.jsx";
import Login from "../pages/Login.jsx";
import { useContext } from "react";
import { Auth } from "../contexts/Auth.js";


 // Layout is cpital letter
  export default function AppRouter() {
    let {authready, user}=useContext(Auth)
    // console.log(authready)
    let isUser = Boolean(user) // !!user
    const router = createBrowserRouter([
      {
        path: "/",
        element: <Layout/>,
        children: [
          { path: "/", element: isUser ? <Home />  : <Navigate to={'/login'}/>},
          { path: "/search", element:isUser ? <Search /> : <Navigate to={'/login'}/>},
          { path: "/create", element:isUser ? <BookForm /> : <Navigate to={'/login'}/>},
          { path: "/edit/:id", element:isUser ? <BookForm /> : <Navigate to={'/login'}/>},
          { path: "/books/:id", element:isUser ? <BookDetail /> : <Navigate to={'/login'}/>},
          { path: "/register", element:!isUser ? <Register /> : <Navigate to={'/'}/>},
          { path: "/login", element:!isUser ? <Login /> : <Navigate to={'/'}/>},
          // { path: "/cinema", element:<cinema /> },
          // {path: "/movie", element: <Movie/>}

        ],
      },
    ]);

    return authready &&  <RouterProvider router={router} />;
  }
  


  