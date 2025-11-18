
import App from './router/index'
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
// import {ThemeContext} from './contexts/Context'
import { ThemeContextProvider } from "./contexts/ThemeContext";
import { AuthProvider } from './contexts/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <ThemeContext.Provider value={{theme : "dark"}} > */}
    <AuthProvider>
    <ThemeContextProvider> 
    <App/>
    </ThemeContextProvider>
    </AuthProvider>
    {/* </ThemeContext.Provider> */}
   
    
  </React.StrictMode>
);

