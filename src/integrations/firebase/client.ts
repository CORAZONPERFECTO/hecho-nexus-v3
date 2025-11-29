import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyCFPClK5hsLLERlZmH1vH3WsSMGv1NyioQ",
    authDomain: "hecho-nexus-v3.firebaseapp.com",
    projectId: "hecho-nexus-v3",
    storageBucket: "hecho-nexus-v3.firebasestorage.app",
    messagingSenderId: "811068710360",
    appId: "1:811068710360:web:fbc17fb7e11fa116f726ad",
    measurementId: "G-R2DG4QH73R"
};

console.log("Firebase Config Loaded (Hecho Nexus v3)");

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
