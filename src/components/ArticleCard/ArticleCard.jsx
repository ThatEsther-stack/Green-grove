import React from "react";
import { Link } from "react-router-dom";
import "./ArticleCard.css";

const ArticleCard = ({ article }) => {
  return (
    <div className="article-card">
      <img src={article.image} alt={article.title} />
      <div className="article-info">
        {/* <span className="article-category">{article.category}</span> */}
        <h3>{article.title}</h3>
        <h4>{article.summary}</h4>
        {/* <p>{article.content}</p> */}
       <Link to={`/articles/${article.id}`} className="read-more">Read More</Link>

      </div>
    </div>
  );
};

export default ArticleCard;
