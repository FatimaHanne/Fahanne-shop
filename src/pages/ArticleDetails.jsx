import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Spinner, Modal, Toast, ToastContainer } from "react-bootstrap";

const ArticleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/article/get/${id}`);
        if (!res.ok) {
          setArticle(null);
          return;
        }
        const data = await res.json();
        setArticle(data);
      } catch (err) {
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  const handleAddToCart = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    // Ajouter au panier
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingIndex = storedCart.findIndex((item) => item.id === article.id);

    if (existingIndex >= 0) {
      storedCart[existingIndex].quantity += 1;
    } else {
     storedCart.push({
          id: article.id,
          name: article.name,
          price: article.price,
          picture: article.picture, // 🔥 On sauvegarde l’image ici
          quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(storedCart));

    // Mettre à jour le badge panier
    window.dispatchEvent(new Event("storage"));

    // Afficher le toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  if (loading) return (
    <div className="text-center my-5">
      <Spinner animation="border" />
      <p>Chargement...</p>
    </div>
  );

  if (!article) return <p className="text-center mt-5">Article introuvable.</p>;

  const imageUrl = article.picture || "https://via.placeholder.com/600x400?text=No+Image";

  return (
    <Container className="py-5">
      <Row className="align-items-center">
        <Col md={6} className="mb-4">
          <Card className="shadow-sm border-0">
            <Card.Img
              variant="top"
              src={imageUrl}
              style={{ objectFit: "cover", maxHeight: 500, borderRadius: '10px' }}
            />
          </Card>
        </Col>

        <Col md={6}>
          <h2 className="fw-bold mb-3">{article.name}</h2>
          <h3 className="text-success mb-3">{article.price} €</h3>
          <p className="text-muted mb-4">{article.content}</p>

          <ul className="list-unstyled mb-4">
            <li><strong>Catégorie:</strong> {article.category}</li>
            <li><strong>Marque:</strong> {article.brand}</li>
            <li><strong>Stock:</strong> {article.stock}</li>
          </ul>

          <div className="d-flex gap-3">
            <Button
              onClick={handleAddToCart}
              className="rounded-3 fw-semibold px-4"
              style={{ backgroundColor: "#E47113", border: "none" }}
            >
              Ajouter au panier
            </Button>
            <Button
              variant="outline-secondary"
              className="rounded-3 px-4"
              onClick={() => navigate(-1)}
            >
              Retour
            </Button>
          </div>
        </Col>
      </Row>

      {/* Toast moderne animé */}
      <ToastContainer position="top-end" className="p-3">
        <Toast
        show={showToast}
        onClose={() => setShowToast(false)}
        autohide
        delay={3000}
        style={{
            backgroundColor: "#28a745", // vert
            color: "white",              // texte blanc
            minWidth: "250px",
            transform: showToast ? "translateY(0)" : "translateY(-100%)",
            opacity: showToast ? 1 : 0,
            transition: "all 0.5s ease",
            borderRadius: "10px",
        }}
        >
  <Toast.Header closeButton={false} style={{ backgroundColor: "#28a745", color: "white", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
    <strong className="me-auto">Panier</strong>
  </Toast.Header>
  <Toast.Body>
    L'article "{article.name}" a été ajouté au panier !
  </Toast.Body>
</Toast>

      </ToastContainer>

      {/* Modal connexion */}
      <Modal show={showLoginModal} onHide={() => setShowLoginModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Connexion requise</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Vous devez être connecté(e) pour ajouter un article au panier.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLoginModal(false)}>Annuler</Button>
          <Button variant="primary" onClick={() => navigate("/login")}>Se connecter</Button>
          <Button variant="outline-primary" onClick={() => navigate("/register")}>S'inscrire</Button>
        </Modal.Footer>
      </Modal>

      {/* Animation CSS du toast */}
      <style>{`
        .custom-toast {
          transform: translateY(-100%);
          opacity: 0;
          transition: transform 0.5s ease, opacity 0.5s ease;
        }
        .custom-toast.show {
          transform: translateY(0);
          opacity: 1;
        }
      `}</style>
    </Container>
  );
};

export default ArticleDetails;
