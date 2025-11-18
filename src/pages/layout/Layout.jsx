import { Outlet, useLocation } from "react-router-dom";
import {
  CSSTransition,
  SwitchTransition,
  TransitionGroup,
} from "react-transition-group";
import Navbar from "../../components/Navbar";
import "./style.css";
import React, { useEffect, useRef } from "react";
import useTheme from "../../hooks/UseTheme";


export default function Layout() {
  let location = useLocation();
  const nodeRef = useRef(null);
  //  const theme={theme:'dark'}

  let { isDark } = useTheme();

  let body = document.body;
  useEffect(() => {
    if (!isDark) {
      body.classList.add("bg-black");
    } else {
      body.classList.remove("bg-black");
    }
  });

  return (
    <div className={`${!isDark ? "bg-black" : ""}`}>

      <Navbar />
     
      <SwitchTransition mode="out-in">
        <CSSTransition
          key={location.pathname}
          nodeRef={nodeRef}
          timeout={600}
          classNames="page"
          unmountOnExit
        >
          <div
            ref={nodeRef}
            className={`max-w-7xl mx-auto mt-4 ml-5 mr-8 md:ml-18 md:mr-18 transition-all duration-500 ${
              !isDark ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            <Outlet />
          </div>
        </CSSTransition>
      </SwitchTransition>
      
    </div>
  );
}
