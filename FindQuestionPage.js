import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { Card, Input, Button } from "semantic-ui-react";
import "./FindQuestionPage.css";

export default function FindQuestionPage() {
  const [questions, setQuestions] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setQuestions(list.filter((item) => item.type === "question"));
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id));// Delete question document by ID
  };

  const filtered = questions.filter(
    (q) =>
      q.title.toLowerCase().includes(filter.toLowerCase()) ||
      q.tags?.join(",").toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="find-question-page">
      <h2>Find Questions</h2>
      <Input
        icon="search"
        placeholder="Filter by title or tag..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: 20 }}
      />
      <Card.Group>
        {filtered.map((q) => ( // Display each question in a card
          <Card key={q.id} fluid>
            <Card.Content>
              <Card.Header>{q.title}</Card.Header>
              <Card.Meta>{q.tags?.join(", ")}</Card.Meta>
              <Card.Description>
                {q.details?.substring(0, 100)}...
              </Card.Description>
            </Card.Content>
            <Card.Content extra>
              <Button
                color="red"
                size="tiny"
                onClick={() => handleDelete(q.id)}
              >
                Delete
              </Button>
            </Card.Content>
          </Card>
        ))}
      </Card.Group>
    </div>
  );
}
