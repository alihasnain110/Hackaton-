import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore,  addDoc,collection, serverTimestamp,getDocs,query,where } from "firebase/firestore";

const firebaseConfig = {
apiKey: "AIzaSyDtEwCV7UcOTK2EMRr04rdRcxlKpZ-DdHo",
  authDomain: "fir-auth110.firebaseapp.com",
  projectId: "fir-auth110",
  storageBucket: "fir-auth110.firebasestorage.app",
  messagingSenderId: "381601242449",
  appId: "1:381601242449:web:13680356bb5aed4db28770",
  measurementId: "G-ZPDTENT622"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export {auth,db, addDoc,collection, serverTimestamp,getDocs,query,where  };

