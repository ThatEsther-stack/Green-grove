import React, { useEffect, useState } from "react";
import ArticleCard from "../ArticleCard/ArticleCard";
import "./Articles.css";

const Articles = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("/data/articles.json")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Error loading articles:", err));
  }, []);

  
  const visibleArticles = articles.slice(0, 6);

  return (
    <div className="articles-page">
      <div className="hero1">
        <h1>Gardening Articles</h1>
        <p>Explore garden tips, plant care, and inspiration to make your garden flourish.</p>
      </div>

      <div className="articles-grid">
       {visibleArticles.map((article) => (
  <ArticleCard key={article.id} article={article} />

))}
      </div>
    </div>
  );
};

export default Articles;
