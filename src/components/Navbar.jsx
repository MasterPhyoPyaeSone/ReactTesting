import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../contexts/Context";
import UseTheme from "../hooks/UseTheme";
import UseLogOut from "../hooks/UseLogOut";
import  { Auth } from "../contexts/Auth"


export default function Navbar() {
  let [search, setSearch] = useState("");
  let navigate = useNavigate();

  let handleSearch = () => {
    navigate("/?title=" + search);
    setSearch("");
  };

  // let Theme = useContext(ThemeContext)
  // console.log(Theme)

  let { changeTheme, isDark } = UseTheme();
 

  // let {LogOut}=use
  let {LogOut}=UseLogOut()
  let signOut =async()=>{
    await LogOut();
    navigate('/login')
  }

  const { user } = useContext(Auth);



  return (
    <nav
      className={`border-1 border-b-fuchsia-800 ${
        isDark ? "bg-white    " : "bg-black   "
      }`}
    >
      <ul className="flex justify-around items-center p-3">
        <div className="flex items-center gap-3">
          <Link to={"/"}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="black"
              className="size-12"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z"
              />
            </svg>
          </Link>

          <Link to={"/"}>
            <li className="text-2xl  font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text  hidden md:block">
              BOOKS
            </li>
          </Link>
        </div>
        <li>
          <div className="relative  max-w-md md:ml-3 ml-0">
            <div className="flex items-center gap-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search..."
                className="md:pl-10 md:pr-4 text-fuchsia-700  md:py-2 md:w-240 w-30 pl-2 ml--30 md:mr-0 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-fuchsia-700 "
              />
              <button className={` ${!isDark ? "bg-pink-500  p-1 rounded-full " : ""}`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="md:size-6 size-4 md:mr-0"
                  onClick={handleSearch}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </li>
        <li className="flex md:gap-7 gap-3 items-center ">
          {/* <button className="text-white bg-fuchsia-700 px-3 py-1 rounded-2xl ">Create</button> */}
          <Link to={"/create"}>
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white md:px-5 md:py-2 px-1 py-0.5 ml-6 rounded-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition flex md:gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <span className="hidden md:block">Create Book</span>
            </button>
          </Link>

          <div className="">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF2yaox2cALIq_yyd-9qEyovEsficJr7X9QQ&s"
              className=" w-10 h-10 rounded-full object-cover border-3 border-b-fuchsia-700 shadow md:w-16 md:h-16"
            ></img>
          </div>
          <div className="w-12 pl-2 ">
            {isDark && (
              <div>
                {/* <img
                  src={LightIcon}
                  alt="img"
                  className="w-8 bg-amber-50 "
                  onClick={() => changeTheme("light")}
                /> */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="white"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-8 "
                  onClick={() => changeTheme("light")}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                  />
                </svg>
              </div>
            )}
            {!isDark && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="white" // change white color
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-8 "
                onClick={() => changeTheme("dark")}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
            )}
          </div>
          <div className="">
            {!user &&<div>
              <Link to={'/login'}><button  className=" rounded-full p-2 bg-fuchsia-700 text-amber-50">LogIn</button></Link>
              <Link to={'register'}><button  className=" rounded-full p-2 bg-blue-700 text-amber-50">SignUp</button></Link>
            </div>}
            {user && <button onClick={signOut} className=" rounded-full p-2 bg-pink-700 text-amber-50">LogOut</button>}
            {/* {!!user && <button onClick={signOut} className=" rounded-full p-2 bg-pink-700 text-amber-50">LogOut</button>} */}


          </div>
        </li>
        {/* <li>Books</li> */}
      </ul>
    </nav>
  );
}
