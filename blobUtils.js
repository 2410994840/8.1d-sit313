import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./firebase";

// Upload file as blob to Firebase Storage
export const uploadBlob = async (file, path) => {
  const storageRef = ref(storage, path);// Create a reference in Firebase Storage
  const snapshot = await uploadBytes(storageRef, file); // Upload the blob
  return await getDownloadURL(snapshot.ref);// Get the download URL after upload
};

// Convert file to blob
export const fileToBlob = (file) => {// Create and
  return new Blob([file], { type: file.type });// return a new Blob object
};

// Create blob from URL
export const urlToBlob = async (url) => {// Fetch the resource at the given URL
  const response = await fetch(url);// Await the fetch response
  return await response.blob();// Convert the response to a Blob and return it
};