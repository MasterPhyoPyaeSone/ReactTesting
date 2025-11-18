// import { useEffect, useReducer } from "react";
// import { Auth } from "../contexts/Auth";
// import { getAuth, onAuthStateChanged } from "firebase/auth";

// // let AuthReducer=(state,action)=>{
// //   switch(action.type){
// //     case "LOG_IN" : return {...state,user : action.payload}
// //     case "LOG_OUT" : return {...state, user : null}
// //     default : return state
// //   }

// // }
// // let auth=getAuth()
// // console.log(auth)
// console.log("hit")
// const AuthProvider = ({ children }) => {
// console.log("hit")


// // let [state,dispatch]=useReducer(AuthReducer,{ user : "null"});

// // useEffect(() => {
// //   const unsubscribe = onAuthStateChanged(auth, (user) => {
// //     if (user) {
// //       dispatch({ type: "LOG_IN", payload: user });
// //     } else {
// //       dispatch({ type: "LOG_OUT" });
// //     }
// //   });

// //   // Clean up the listener on unmount
// //   return () => unsubscribe();
// // }, []);

//   return <Auth.Provider value={{user : "jj"}}>{children}</Auth.Provider>;
// };

// export { AuthProvider };


import { useEffect, useReducer } from "react";
import { Auth } from "../contexts/Auth"; // Ensure this is React.createContext()
import { getAuth, onAuthStateChanged } from "firebase/auth";

const auth = getAuth();

const AuthReducer = (state, action) => {
  switch (action.type) {
    case "LOG_IN":
      return { ...state, user: action.payload };
    case "LOG_OUT":
      return { ...state, user: null };
      case "AUTH_READY":
      return { ...state, authready : true };
    default:
      return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, { user: null ,authready : false});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch({type : "AUTH_READY" , })
      if (user) {
        dispatch({ type: "LOG_IN", payload: user });
      } else {
        dispatch({ type: "LOG_OUT" });
      }
    });

    return () => unsubscribe(); // Clean up on unmount
  }, []);

  return <Auth.Provider value={ state }>{children}</Auth.Provider>;
};

export { AuthProvider };

