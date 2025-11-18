import React from "react";
import { Link, useParams } from "react-router-dom";
import useTheme from "../hooks/UseTheme";
import UseFirebase from "../hooks/UseFirebase";

export default function PageDetail() {
  const { id } = useParams();
  //  get data from json server
  // useEffect(() => {
  //   // Start loading
  //   setLoading(true);
  //   setError(null);
  //   // let url="http://localhost:3001/books";
  //   fetch(`http://localhost:3001/books/${id}`)
  //     .then((res) => {
  //       if (!res.ok) {
  //         throw new Error("Failed to fetch book data");
  //       }
  //       return res.json();
  //     })
  //     .then((data) => {
  //       setBook(data);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       setError(err.message);
  //       setLoading(false);
  //     });
  // }, [id]);

  let { GetDetailDoc } = UseFirebase();
  let {
    data: book,
    loading,
    error,
    BookDateFormatExample,
  } = GetDetailDoc("books", id);
  if (loading)
    return (
      <div
        className="flex justify-center items-center py-20"
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <svg
          className="animate-spin h-14 w-14 text-gray-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          ></path>
        </svg>
        <span className="sr-only">Loading...</span>

        {/*  */}
      </div>
    );

  if (error) return <p>Error: {error}</p>;
  if (!book) return <p>No book found.</p>;

  let { isDark } = useTheme;

  return (
    <div className="h-screen">
      <div
        className={`max-w-6xl mx-auto p-6 sm:p-10  bg-white rounded-lg shadow-md my-8 ${
          !isDark ? " border-fuchsia-700 border-2" : " border-white border-2"
        } `}
      >
        <div className="flex flex-col lg:flex-row gap-8">
          <div class="flex-shrink-0 lg:w-50 items-center p-2 pl-13 md:pl-0">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ1K_Y8KVyiu2GbBwKQix-8Bi7yhDsxOQBUw&s"
              alt="Book cover image"
              class="rounded-lg shadow-md w-50 object-cover h-80 ml-3 md:ml-0"
            />
          </div>
          <div class="flex-grow lg:w-2/3 flex flex-col justify-start">
            <header class="mb-6">
              <h1 class="text-4xl font-extrabold tracking-tight mb-3">
                {" "}
                {book.title}
              </h1>
              <div class="flex flex-wrap items-center text-gray-600 space-x-4 text-sm sm:text-base mb-1">
                <span class="font-semibold text-fuchsia-700">
                  By {book.author}
                </span>
                <span>•</span>
                <time datetime="2023-05-20" class="italic">
                  Published {BookDateFormatExample()}
                </time>
              </div>
              <div class="flex flex-wrap gap-2 mt-3">
                {/* {BookCategoryList(book.category)} */}

                {book.category.map((c, index) => (
                  <span
                    key={index}
                    class="bg-indigo-100 text-pink-500  text-xs sm:text-sm font-semibold py-1 px-3 rounded-full gap-2"
                  >
                    {c.split(",")}
                  </span>
                ))}
              </div>
            </header>
            <div class="mb-5">
              <h2 class="text-lg font-semibold mb-3 text-gray-700">Summary</h2>
              <p class="leading-relaxed text-gray-800">
                {book.summary}{" "}
                <Link to={"/"}>
                  <p className="text-fuchsia-700">See More..</p>
                </Link>
              </p>
            </div>
            <span class="bg-indigo-100 text-pink-500  text-xs sm:text-sm font-semibold py-1 px-3 rounded-full w-27">
              {book.edition}
            </span>

            <p className="mt-2">
              <span class="font-semibold">Page Count:</span> {book.page_count}{" "}
              pages
            </p>
          </div>

          <div className=" w-80 pl-2">
            <div className="">
              <p>
                <span class="font-semibold">Target Audience:</span>
              </p>
              <ul class="list-disc list-inside text-sm text-gray-700 ml-2">
                {book.target_audience.map((t, index) => (
                  <li key={index}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mt-5">
              <p>
                <span class="font-semibold">Awards:</span>
              </p>
              <ul class="list-disc list-inside text-sm text-gray-700 ml-2">
                {book.awards.map((a, index) => (
                  <li key={index}>{a}</li>
                ))}
                <li>Best Design Book 2023</li>
                <li>Readers' Choice Award</li>
              </ul>
            </div>

            <section className="mt-5">
              <h2 class="text-lg font-semibold mb-3 text-gray-700">Rating</h2>
              <div class="flex items-center space-x-2 text-yellow-400">
                <svg
                  class="w-6 h-6 star"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.175 0l-3.37 2.447c-.784.57-1.838-.197-1.54-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.067 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
                </svg>
                <svg
                  class="w-6 h-6 star"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.175 0l-3.37 2.447c-.784.57-1.838-.197-1.54-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.067 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
                </svg>
                <svg
                  class="w-6 h-6 star"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.175 0l-3.37 2.447c-.784.57-1.838-.197-1.54-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.067 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
                </svg>
                <svg
                  class="w-6 h-6 star"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.175 0l-3.37 2.447c-.784.57-1.838-.197-1.54-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.067 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
                </svg>
                <svg
                  class="w-6 h-6 star text-gray-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.175 0l-3.37 2.447c-.784.57-1.838-.197-1.54-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.067 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
                </svg>
                <span class="text-gray-700 font-semibold">4.0 / 5</span>

                {/*  */}
              </div>
            </section>
            <div className="mt-7 items-start">
              <Link to={"/"}>
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white md:px-5 md:py-2 px-1 py-0.5  rounded-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition flex md:gap-3">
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
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                    />
                  </svg>

                  <span className="hidden md:block">Buy Now</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
