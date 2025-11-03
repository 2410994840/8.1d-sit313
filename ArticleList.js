import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { Card } from "semantic-ui-react";

export default function ArticleList() {
  const [articles, setArticles] = useState([]);// State to hold list of articles

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));// Query to fetch articles ordered by creation date
    const unsubscribe = onSnapshot(q, (snapshot) => {// Real-time listener for Firestore collection
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));// Map documents to array of article objects
      setArticles(list.filter((item) => item.type === "article"));// Filter to only include articles
    });
    return () => unsubscribe();// Cleanup listener on unmount
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Articles</h2>
      <Card.Group>
        {articles.map((article) => (
          <Card key={article.id} fluid>
            {(article.imageFile || article.imageURL) && (
              <Card.Content>
                <img src={article.imageFile || article.imageURL} alt={article.title} style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }} />
              </Card.Content>
            )}
            <Card.Content>
              <Card.Header>{article.title}</Card.Header>
              <Card.Meta>{article.tags?.join(", ")}</Card.Meta>
              <Card.Description>{article.abstract}</Card.Description>
            </Card.Content>
          </Card>
        ))}
      </Card.Group>
    </div>
  );
}