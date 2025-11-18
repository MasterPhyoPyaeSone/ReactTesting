import { Link } from "react-router-dom";
import useTheme from "../hooks/UseTheme";
import UseFirebase from "../hooks/UseFirebase";

export default function BookLists() {
  // json connect and get data
  // let location =useLocation();
  // let params= new URLSearchParams(location.search)
  // let title=params.get('title')
  // let search="1989";
  // let { data: books, loading, error } = UseFetch(`http://localhost:3001/books/${title ? `?title=${title}` : '' }`);

  let { GetCollection, DeleteDoc } = UseFirebase();
  let { data: books, error, loading } = GetCollection("books");
  let { delete_book } = DeleteDoc("books");
  let { isDark } = useTheme();

  //
  return (
    <div>
      <div className="p-6 ">
        <h1 className="text-3xl font-bold mb-6 text-center text-fuchsia-600 mt-5 md:mt-0 ">
          Book List
        </h1>
        <div class="container mx-auto px-4 py-6">
          {error && (
            <div class="bg-gray-100 flex items-center justify-center h-screen">
              <div class="text-center px-6">
                <h1 class="text-6xl font-bold text-gray-800 mb-4">404</h1>
                <p class="text-2xl text-gray-600 mb-4">Page Not Found</p>
                <p class="text-gray-500 mb-8">
                  Sorry, the page you’re looking for doesn’t exist or has been
                  moved.
                </p>
                <Link to={"/"}>
                  <button class="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition duration-300">
                    Go Home
                  </button>
                </Link>
              </div>
            </div>
          )}
          {loading && (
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
          )}
          {/* {!error && <p>{loading}</p>} */}
          <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {/* <!-- Card --> */}
            {!!books &&
              books.map((book) => (
                <div
                  key={book.id}
                  className={`bg-white  ${
                    !isDark ? " border-fuchsia-700 border-2" : ""
                  }    rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300`}
                >
                  {/* { console.log(book.id)} */}
                  <Link to={`/books/${book.id}`} key={book.id}>
                    <img
                      className="w-full h-48 object-cover"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ1K_Y8KVyiu2GbBwKQix-8Bi7yhDsxOQBUw&s"
                      alt="Book Cover"
                    />
                  </Link>
                  <div class="p-4">
                    <h3 class="text-lg font-semibold mb-1">{book.title}</h3>
                    <p class="text-sm text-gray-500 mb-2">{book.author}</p>
                    <p class="text-sm text-gray-700 line-clamp-3">
                      {book.summary}
                    </p>
                    <div class="mt-3 flex justify-between items-center text-sm text-gray-600">
                      <span>📖 {book.page_count} pages</span>
                      <span>⭐ {book.rating}</span>
                    </div>
                  </div>
                  <button onClick={(e) => delete_book(e, book.id)}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="red"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                      />
                    </svg>
                  </button>
                  <Link to={`/edit/${book.id}`}>
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="blue"
                        className="size-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                        />
                      </svg>
                    </button>
                  </Link>
                </div>
              ))}
          </div>
        </div>
        <div>
          {!books && !books.length && (
            <p className="text-center  ">Not book found?????</p>
          )}
        </div>
      </div>
      {/*  */}
    </div>
  );
}
