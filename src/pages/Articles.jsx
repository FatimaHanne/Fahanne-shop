import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/article/all");

        if (!res.ok) {
          console.log("Erreur serveur :", res.status);
          return;
        }

        const data = await res.json();
        console.log("Articles reçus :", data);

        setArticles(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Erreur fetch :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Loader
  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </Spinner>
        <p>Chargement des articles...</p>
      </div>
    );
  }

  // Aucun article
  if (!articles || articles.length === 0) {
    return <p className="text-center mt-5">Aucun article disponible.</p>;
  }

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Tous les Articles</h2>

      <Row>
          {articles.map((article) => {
      // Utilise directement l'URL stockée dans picture
      const imageUrl = article.picture
        ? article.picture
        : "https://via.placeholder.com/400x300?text=No+Image";

      return (
        <Col md={4} sm={6} xs={12} key={article.id} className="mb-4">
          <Card className="shadow-sm h-100 rounded-4 overflow-hidden">
           <Link to={`/article/${article.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <Card.Img
                variant="top"
                src={imageUrl}
                style={{ height: "300px", objectFit: "cover", cursor: 'pointer' }}
              />
            </Link>
            <Card.Body className="d-flex flex-column">
              <Card.Title className="fw-bold">{article.name}</Card.Title>
              {/* <Card.Text className="text-muted">{article.content}</Card.Text> */}
              <Card.Text className="fw-bold">{article.price} €</Card.Text>
              <Card.Text className="text-small mb-2">
                <small>Catégorie : {article.category}</small>
                <br />
                <small>Marque : {article.brand}</small>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      );
    })}


      </Row>
    </div>
  );
};

export default Articles;
