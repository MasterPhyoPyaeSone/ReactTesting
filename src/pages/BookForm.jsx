import React, { useEffect, useState } from "react";
import useTheme from "../hooks/UseTheme";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import app from "../firebase";
import { useParams } from "react-router-dom";

export default function CreateBook() {
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    body: "",
    summary: "",
    publication_date: "",
    rating: "",
    category: [],
    page_count: "",
    edition: "",
    target_audience: [],
    awards: [],
    date: serverTimestamp(),
  });
  let [isEdit, setisEdit] = useState(false);

  //input change data
  const handleChange = (e) => {
    // e.preventDefault();
    const { name, value } = e.target;
    const arrayFields = ["category", "target_audience", "awards"];

    setFormData((prev) => ({
      ...prev,
      // [name]: value,
      [name]: arrayFields.includes(name)
        ? value
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean)
        : value,
    }));
  };

  // add data to json server
  // const handleSubmit = async (e) => {

  //   e.preventDefault();

  //     try {
  //       const response = await fetch("http://localhost:3001/books", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(formData),
  //       });
  //       // setSuccess(true);

  //       if (!response.ok) {
  //         console.error("Fetch failed with status:", response.status);
  //         alert("Submission failed");
  //         return;
  //       }

  //       // console.log("Success");
  //       setSuccess(true);
  //     } catch (err) {
  //       console.error("🚨 FETCH ERROR:", err); // <- If this logs, it would have triggered reload without catch
  //       alert("Fetch error. Check your backend.");
  //     }

  // };


  // store data from table
  let { id } = useParams();  // id get
  let db = getFirestore(app);
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (isEdit) {
     // console.log(formData.rating);
      let ref = doc(db, "books", id);
      await updateDoc(ref, formData);
      setSuccess(true);
      setFormData({
        title: "",
        author: "",
        body: "",
        summary: "",
        publication_date: "",
        rating: "",
        category: [],
        page_count: "",
        edition: "",
        target_audience: [],
        awards: [],
      });
    } 
    //add data
    else {
      const ref = collection(db, "books");
      try {
        addDoc(ref, formData);
        setSuccess(true);
        setFormData({
          title: "",
          author: "",
          body: "",
          summary: "",
          publication_date: "",
          rating: "",
          category: [],
          page_count: "",
          edition: "",
          target_audience: [],
          awards: [],
        });
        console.log("Document successfully written!");
      } catch (error) {
        console.error("Error adding document: ", error);
      }
    }
  };

  //auto fill data to form
  useEffect(() => {
    if (id) {
      setisEdit(true);
      let ref = doc(db, "books", id);
      getDoc(ref).then((doc) => {
        setFormData(doc.data());
      });
    } else {
      setisEdit(false);
      setFormData({
        title: "",
        author: "",
        body: "",
        summary: "",
        publication_date: "",
        rating: "",
        category: [],
        page_count: "",
        edition: "",
        target_audience: [],
        awards: [],
      });
    }
  }, [id]);

  let isDark = useTheme();

  return (
    <div className="h-screen ">
      {success && (
        <div
          className="relative bg-green-100 border md:w-3xl md:ml-63 w-95   items-center flex border-green-400 text-green-700 px-4 py-3 rounded mb-4"
          role="alert"
        >
          <strong className="font-bold">Success!</strong>
          <span className="block sm:inline">
            {" "}
            Your book was successfully create.
          </span>
          <button
            onClick={() => setSuccess(false)}
            className="absolute right-1 text-green-700 hover:text-green-900 font-bold text-xl mr-5"
            aria-label="Close"
          >
            &times;
          </button>
        </div>
      )}
      <div class="flex items-center justify-center p-4 ">
        <form
          class={`    shadow-md rounded-lg max-w-4xl w-full p-8 space-y-6 ${
            !isDark ? "dark:bg-slate-950  " : ""
          }`}
          // onSubmit={handleSubmit}
        >
          {/* alert  */}

          <h2 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">
            Book Detail Form
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 ">
            <div>
              <label
                for="title"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                placeholder="Book Title"
                required
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500  focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                for="author"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Author
              </label>
              <input
                type="text"
                id="author"
                name="author"
                value={formData.author}
                placeholder="Author Name"
                required
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div class="md:col-span-2">
              <label
                for="body"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Body
              </label>
              <textarea
                id="body"
                name="body"
                value={formData.body}
                placeholder="The main content or body of the book (approx 200 words)"
                rows="6"
                required
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md resize-y focus:ring-indigo-500 focus:border-indigo-500"
              ></textarea>
            </div>

            <div class="md:col-span-2">
              <label
                for="summary"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Summary
              </label>
              <textarea
                id="summary"
                name="summary"
                value={formData.summary}
                placeholder="Brief summary of the book"
                rows="3"
                required
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md resize-y focus:ring-indigo-500 focus:border-indigo-500"
              ></textarea>
            </div>

            <div>
              <label
                for="published-date"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Published Date
              </label>
              <input
                type="date"
                id="published-date"
                name="publication_date"
                value={formData.publication_date}
                required
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                for="rating"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Rating (0-5)
              </label>
              <input
                type="number"
                id="rating"
                name="rating"
                value={formData.rating}
                min="0"
                max="5"
                step="0.1"
                placeholder="4.8"
                required
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                for="category"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Category
              </label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                placeholder="e.g. Fiction, Science"
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p class="text-xs text-gray-500 mt-1">
                Separate categories with commas.
              </p>
            </div>

            <div>
              <label
                for="edition"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Edition
              </label>
              <input
                type="text"
                id="edition"
                name="edition"
                value={formData.edition}
                placeholder="e.g. 2nd Edition"
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                for="page-count"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Page Count
              </label>
              <input
                type="number"
                id="page-count"
                name="page_count"
                value={formData.page_count}
                min="1"
                placeholder="320"
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div class="md:col-span-2">
              <label
                for="target-audience"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Target Audience
              </label>
              <input
                type="text"
                id="target-audience"
                name="target_audience"
                value={formData.target_audience}
                placeholder="e.g. Students, Designers"
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p class="text-xs text-gray-500 mt-1">
                Separate multiple audiences with commas.
              </p>
            </div>

            <div class="md:col-span-2">
              <label
                for="awards"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Awards
              </label>
              <textarea
                id="awards"
                name="awards"
                value={formData.awards}
                placeholder="List any awards"
                onChange={handleChange}
                class="w-full px-4 py-2 border border-gray-300 rounded-md resize-y focus:ring-indigo-500 focus:border-indigo-500"
              ></textarea>
              <p class="text-xs text-gray-500 mt-1">
                Separate multiple awards with commas or list on new lines.
              </p>
            </div>
          </div>

          <button
            // type="submit"
            type="button"
            onClick={handleSubmitForm}
            class="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500  hover:bg-fuchsia-700 focus:ring-fuchsia-700  focus:ring-2 focus:ring-offset-2 text-white font-bold rounded-md transition"
          >
            {isEdit ? "Update Book Details" : "Create Book Details"}
          </button>
        </form>
      </div>
    </div>
  );
}
