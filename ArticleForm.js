import React, { useState } from "react";
import "./articleform.css";

/* ArticleForm Component - Handles article creation with image blob functionality - Supports both URL-based images and file uploads converted to base64 blobs
 */
export default function ArticleForm({ onSubmit }) {
  // Form state management for article content
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  
  // Image handling state - supports two methods:
  const [imageFile, setImageFile] = useState("");  // Stores base64 blob data from uploaded files
  const [imageURL, setImageURL] = useState("");    // Stores direct URL links to images
  
  // Preview state to show selected image before submission
  const [previewURL, setPreviewURL] = useState(null);
  /**
   * Blob Function: Converts uploaded image files to base64 blob format
   * This is the core blob functionality that transforms binary file data
   * into a text-based format that can be stored in Firestore database
   */
  const handleImageChange = (e) => {
    // Get the first selected file from the input
    const file = e.target.files[0];
    if (!file) return; // Exit if no file selected
    
    // Create FileReader to convert file to blob (base64 format)
    const reader = new FileReader();
    
    // Define what happens when the file reading is complete
    reader.onloadend = () => {
      // Store the base64 blob data (starts with "data:image/...;base64,")
      setImageFile(reader.result);  // This contains the actual blob data
      setPreviewURL(reader.result); // Use same blob data for preview
      setImageURL("");              // Clear URL field since we're using file upload
    };
    
    // Start the conversion process - this triggers the blob transformation
    // readAsDataURL converts the binary file into a base64-encoded string (blob)
    reader.readAsDataURL(file);
  };
  /**
   * Form submission handler - packages all data including blob for database storage
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    
    // Create payload object with all article data
    const payload = {
      type: "article",
      title: title.trim(),
      abstract: abstract.trim(),
      content: content.trim(),
      tags: tags.split(",").map(t => t.trim()).filter(Boolean), // Convert comma-separated tags to array
      imageFile,  // Contains base64 blob data if file was uploaded
      imageURL,   // Contains URL string if URL was pasted
    };

    try {
      // Send the payload (including blob data) to parent component for Firestore storage
      await onSubmit?.(payload);
      
      // Reset all form fields after successful submission
      setTitle("");
      setAbstract("");
      setContent("");
      setTags("");
      setImageFile("");    // Clear the blob data
      setImageURL("");     // Clear the URL data
      setPreviewURL(null); // Clear the preview
    } catch (error) {
      console.error("Error in submitting the article:", error);
      alert("unfortunately.. Failed to post article.please try again.");
    }
  };

  const disabled = !title.trim() || !content.trim();

  return (
    <form className="form-block" onSubmit={handleSubmit}>
      <h2>Write an Article</h2>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          placeholder="Enter a descriptive title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Add an Image</label>
        <input
          type="url"
          placeholder="Paste image URL here"
          value={imageURL}
          onChange={(e) => {
            // When user pastes a URL, clear the blob data and use URL instead
            setImageURL(e.target.value);     // Store the pasted URL
            setImageFile("");                // Clear any existing blob data
            setPreviewURL(e.target.value);   // Use URL for preview
          }}
          style={{ marginBottom: "10px" }}
        />
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
            id="file-input"
          />
          <button
            type="button"
            onClick={() => document.getElementById('file-input').click()}
            style={{ padding: "8px 16px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Browse
          </button>
          <button
            type="button"
            onClick={() => {
              // Clear all image data - both URL and blob
              setImageURL("");      // Clear URL data
              setImageFile("");     // Clear blob data
              setPreviewURL(null);  // Clear preview
            }}
            style={{ padding: "8px 16px", backgroundColor: "#6c757d", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Clear
          </button>
        </div>
        {/* Image preview - shows either blob data or URL */}
        {previewURL && (
          <div style={{ marginTop: "10px", textAlign: "center" }}>
            <img
              src={previewURL}  // Can display both base64 blob data and regular URLs
              alt="Preview"
              style={{ maxWidth: "100%", maxHeight: "200px", borderRadius: "10px" }}
            />
          </div>
        )}
      </div>

      <div className="form-group">
        <label>Abstract</label>
        <textarea
          rows={3}
          placeholder="Enter a 1-paragraph abstract"
          value={abstract}
          onChange={(e) => setAbstract(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Article Text</label>
        <textarea
          rows={8}
          placeholder="Write your article content here…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Tags</label>
        <input
          type="text"
          placeholder="Add up to 3 tags, e.g. React, Firebase"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
      </div>



      <div className="form-actions">
        <button type="submit" disabled={disabled}>Post</button>
      </div>
    </form>
  );
}
