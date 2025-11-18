import React, { useEffect, useState } from "react";
import {
  getFirestore,
  collection,
  query,
  orderBy,
  doc,
  deleteDoc,
  onSnapshot,
  
} from "firebase/firestore";
import app from "../firebase/index";

export default function UseFirebase() {
  const db = getFirestore(app);

  let GetCollection = (colName) => {
    let [data, setdata] = useState([]);
    let [error, seterror] = useState();
    let [loading, setloading] = useState(false);
    //firebase
    useEffect(() => {
      setloading(false);
      let ref = collection(db, colName); // database and collection
      let q = query(ref, orderBy("title", "desc")); // title order
      // console.log(q)
      // getDocs(q).then();
      // realTime Database
      onSnapshot(q, (docs) => {
        //getDocs (not getDoc) // getDocuments (promise)

        if (docs.empty) {
          seterror("not fetch error");
          setloading(false);
          seterror("");
        }
        let collection = [];
        docs.forEach((doc) => {
          let data = { id: doc.id, ...doc.data() };
          collection.push(data);
        });
        setloading(false);
        setdata(collection);

        seterror("");
      });
    }, [colName]);
    return { data, error, loading };
  };

 

  let DeleteDoc = (colName) => {
    let delete_book = async (e, id) => {
      e.preventDefault();  // page default 
      let ref = doc(db, colName, id);
      await deleteDoc(ref); // Backend
      // setbooks((prev) => prev.filter((books) => books.id !== id)); // UI maintain the data
      console.log("oki");
    };
    return { delete_book };
  };

  let GetDetailDoc = (colName, id) => {
    const [data, setdata] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
      setLoading(true);
      let ref = doc(db, colName, id);
      onSnapshot(ref, (doc) => {
        if (doc.exists()) {
          let data = { id: doc.id, ...doc.data() };
          setdata(data);
          setLoading(false);
        } else {
          setError("not fetch data");
          setLoading(false);
        }
      });
    }, [colName, id]); // if id include this function runn

    // date
    function BookDateFormatExample() {
      const dateString = data.publication_date;
      // Convert the date string to a Date object
      const date = new Date(dateString);
      // Format the date as "June 8, 1949"

      const formattedDate = date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      return formattedDate;
    }
    return { data, loading, error, BookDateFormatExample };
  };



  return { GetCollection, DeleteDoc, GetDetailDoc };
}
