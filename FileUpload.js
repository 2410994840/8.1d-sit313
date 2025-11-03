import React, { useState } from 'react';
import { uploadBlob } from './blobUtils';

const FileUpload = () => {
  const [file, setFile] = useState(null);// State to hold selected file
  const [url, setUrl] = useState('');// State to hold uploaded file URL

  const handleUpload = async () => {// Upload handler
    if (file) {// Check if file is selected
      const downloadURL = await uploadBlob(file, `uploads/${file.name}`);// Upload file and get download URL
      setUrl(downloadURL);// Set the URL state with the uploaded file URL
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
      {url && <img src={url} alt="Uploaded" style={{maxWidth: '200px'}} />}
    </div>
  );
};

export default FileUpload;