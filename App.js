import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NewPostPage from "./NewPostPage";
import FindQuestionPage from "./FindQuestionPage";
import ArticleList from "./ArticleList";
import "semantic-ui-css/semantic.min.css";

export default function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>New Post</Link>
        <Link to="/find" style={{ marginRight: "10px" }}>Find Questions</Link>
        <Link to="/articles">Articles</Link>
      </nav>
      <Routes>
        <Route path="/" element={<NewPostPage />} />
        <Route path="/find" element={<FindQuestionPage />} />
        <Route path="/articles" element={<ArticleList />} />
      </Routes>
    </Router>
  );
}
