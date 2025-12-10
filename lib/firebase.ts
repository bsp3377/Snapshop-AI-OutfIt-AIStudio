import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXtbONMazHY98mHx1lbN_1MZt0FIOEV5A",
  authDomain: "snapshop-ai-ec671.firebaseapp.com",
  projectId: "snapshop-ai-ec671",
  storageBucket: "snapshop-ai-ec671.firebasestorage.app",
  messagingSenderId: "396518553490",
  appId: "1:396518553490:web:ace6f2cfae90c95dfdb34b",
  measurementId: "G-N2FGN10WT8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
