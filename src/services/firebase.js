import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    query,
    orderBy,
    serverTimestamp
} from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA1hDcWHTqFd8AXqOe4jYXycVJBeY174tk",
    authDomain: "travel-reimbursement-9381e.firebaseapp.com",
    projectId: "travel-reimbursement-9381e",
    storageBucket: "travel-reimbursement-9381e.firebasestorage.app",
    messagingSenderId: "1010647111746",
    appId: "1:1010647111746:web:c6bada900eb1a59541f5db",
    measurementId: "G-GRFQ2EQY7K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

const COLLECTION_NAME = "travelEntries";

export const addEntry = async (entry) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...entry,
            createdAt: serverTimestamp()
        });
        return { id: docRef.id, ...entry };
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};

export const getEntries = async () => {
    const q = query(collection(db, COLLECTION_NAME), orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateEntry = async (id, entry) => {
    const entryRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(entryRef, entry);
};

export const deleteEntry = async (id) => {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
};

export { db };
