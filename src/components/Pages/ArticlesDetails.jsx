import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"; 
import "./ArticlesDetails.css";

const ArticleDetails = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    fetch("/data/articles.json")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((item) => item.id === id || item.id === parseInt(id));
        setArticle(selected);

        if (selected) {

          const relatedArticles = data
            .filter(
              (item) =>
                item.id !== selected.id && item.category === selected.category
            )
            .slice(0, 2);

          setRelated(relatedArticles);
        }
      })
      .catch((err) => console.error("Error loading article:", err));
  }, [id]);

  if (!article) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="article-details">
      <div className="article-header">
        <img src={article.image} alt={article.title} className="article-banner" />
        <h1>{article.title}</h1>
        <p className="article-date">{article.date}</p>
      </div>

      <div className="article-content">
        <p>{article.content}</p>
      </div>

      <div className="related-section">
        <h2>Related Reads</h2>
        <div className="related-articles">
          {related.map((rel) => (
            <div key={rel.id} className="related-card">
              <img src={rel.image} alt={rel.title} />
              <h3>{rel.title}</h3>
              <p>{rel.summary}</p>
             <Link to={`/articles/${rel.id}`} className="read-more">Read More</Link>
            </div>
          ))}
        </div>
      </div>
      <div className="back-to-articles">
  <Link to="/articles" className="back-btn">
    ← 
  </Link>
</div>
    </div>
  );
};

export default ArticleDetails;
