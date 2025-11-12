import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDIw-V3zcm_Xpw2VCZRY5k-LMhYTPl3FJA",
  authDomain: "web-cars-sales.firebaseapp.com",
  projectId: "web-cars-sales",
  storageBucket: "web-cars-sales.firebasestorage.app",
  messagingSenderId: "738061058877",
  appId: "1:738061058877:web:b6b85fcca1926d19967b54"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };