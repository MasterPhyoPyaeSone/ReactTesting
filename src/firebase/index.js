import { initializeApp } from 'firebase/app';// search from firebase to javascript
// import { getFirestore } from 'firebase/firestore';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCMnJ5VJ97AqSly4MSBmTWZkXL2tjoBckI",
    authDomain: "library-app-16c90.firebaseapp.com",
    projectId: "library-app-16c90",
    storageBucket: "library-app-16c90.firebasestorage.app",
    messagingSenderId: "843765831404",
    appId: "1:843765831404:web:cfb987da349ff77771f7c9",
    measurementId: "G-LFNDXLJ0TX"
  };

  const app = initializeApp(firebaseConfig);// search from firebase to javascript
  
  export default app;
  //  let db = getFirestore(app);
  // export {db}