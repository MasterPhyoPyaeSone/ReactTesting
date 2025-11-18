// src/context/ContextProvider.jsx
// import React, { useState } from "react";
import { useReducer } from "react";
import { ThemeContext } from "./Context";

// state -> theme: "dark", (org)  , action -> type: "CHANGE_THEME", payload: "light" (new)
// this function is very import because it must be outside of function why not to be rerunner !!!
let ThemeReducer = (state, action) => {
  // console.log(state,action)
  switch (action.type) {
    case "CHANGE_THEME":
      return { ...state, theme: action.payload }; // ...state -> theme : dark , theme : light (theme = theme 0verwrite) -> theme : light
    default:
      return state;
  }
};

const ThemeContextProvider = ({ children }) => {
  //state ->  theme : 'dark' ,dispatch -> ThemeReducer() call
  // dispatch -> run ThemeReduser()
  let [state, dispatch] = useReducer(ThemeReducer, {
    theme: "dark",
  });

  let changeTheme = (theme) => {
    // action -> type + payload(data)
    dispatch({ type: "CHANGE_THEME", payload: theme });
  };

  let isDark= state.theme === 'dark'

  return (
    //value={{ theme : "dark" }}
    <ThemeContext.Provider value={{ ...state, changeTheme,isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContextProvider };



