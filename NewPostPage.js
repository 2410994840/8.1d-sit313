import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import QuestionForm from "./QuestionForm";
import ArticleForm from "./ArticleForm";
import "./newpostpage.css";

export default function NewPostPage() {
  const [postType, setPostType] = useState("question");

  const handleSubmit = async (payload) => {
    console.log("Submitting payload:", payload);
    console.log("ImageFile value:", payload.imageFile);
    console.log("ImageURL value:", payload.imageURL);

    try {
      const docData = {
        ...payload,
        imageURL: payload.imageURL || "",
        imageFile: payload.imageFile || "",
        createdAt: serverTimestamp(),
      };

      console.log("Final docData:", docData);
      const docRef = await addDoc(collection(db, "posts"), docData);
      console.log("Document added with ID:", docRef.id);

      alert(`${payload.type} posted successfully!`);
    } catch (err) {
      console.error("Error adding post:", err);
      alert(`Failed to add ${payload.type}. Error: ${err.message}`);
      throw err;
    }
  };

  return (
    <div className="new-post-page">
      <h1 className="page-title">Create a New Post</h1>

      <div className="post-type-box">
        <span className="label">Select Post Type:</span>
        <label>
          <input
            type="radio"
            name="postType"
            value="question"
            checked={postType === "question"}
            onChange={() => setPostType("question")}
          />
          Question
        </label>
        <label>
          <input
            type="radio"
            name="postType"
            value="article"
            checked={postType === "article"}
            onChange={() => setPostType("article")}
          />
          Article
        </label>
      </div>

      {postType === "question" ? (
        <QuestionForm onSubmit={handleSubmit} />
      ) : (
        <ArticleForm onSubmit={handleSubmit} />
      )}
    </div>
  );
}
