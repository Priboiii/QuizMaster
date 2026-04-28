import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBykf-0hP-173jSbFlb8xNvkvJZ1zyLENk",
  authDomain: "online-quiz-app-f8b80.firebaseapp.com",
  projectId: "online-quiz-app-f8b80",
  storageBucket: "online-quiz-app-f8b80.firebasestorage.app",
  messagingSenderId: "138340196541",
  appId: "1:138340196541:web:43a9958f0484b0b20f57d4"
};

// Initialize Firebase and export the app
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and export it so your React components can use it
export const auth = getAuth(app);