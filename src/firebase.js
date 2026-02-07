import {
    initializeApp
} from "firebase/app";
import {
    getFirestore
} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDo0-2k0SLTHXqQXp4B6U5axzU6N0ApgjQ",
    authDomain: "finance-tracker-3b8aa.firebaseapp.com",
    projectId: "finance-tracker-3b8aa",
    storageBucket: "finance-tracker-3b8aa.firebasestorage.app",
    messagingSenderId: "230906892886",
    appId: "1:230906892886:web:c00f7aeaa693bed755e1f7",
    measurementId: "G-4MWX1DCVVR"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);