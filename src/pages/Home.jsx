import React from "react";
import { Card, Row, Col, Button, Badge, Container } from "react-bootstrap";
import Categories from "../sections/Categories";

const collectionArticles = [
  {
    id: 1,
    title: "T-shirt Casual Homme",
    image: "https://plus.unsplash.com/premium_photo-1671656349240-c2dac4acfc2d?w=600&auto=format&fit=crop&q=60",
    price: "25€",
    review: "Très confortable et stylé !",
    category: "Homme",
  },
  {
    id: 2,
    title: "Jeans Slim Femme",
    image: "https://images.unsplash.com/photo-1678219376035-90da4bda4926?w=600&auto=format&fit=crop&q=60",
    price: "49€",
    review: "Bonne coupe et qualité correcte.",
    category: "Femme",
  },
  {
    id: 3,
    title: "Veste en Cuir",
    image: "https://images.unsplash.com/photo-1623609163859-ca93c959b98a?w=600&auto=format&fit=crop&q=60",
    price: "120€",
    review: "Superbe veste, chaud et élégant !",
    category: "Homme",
  },
  {
    id: 4,
    title: "Sac à Main Chic",
    image: "https://media.istockphoto.com/id/845877088/photo/white-handbag.jpg?s=612x612&w=0&k=20&c=LmRa0u5D3by6vdrDrTAMsNkR6DbthWBkjkxIHTy2qv4=",
    price: "79€",
    review: "Très pratique !",
    category: "Accessoires",
  },
  {
    id: 5,
    title: "Chaussures tendance",
    image: "https://images.unsplash.com/photo-1670938258821-2956d4ce9c9b?w=600&auto=format&fit=crop&q=60",
    price: "59€",
    review: "Confortables !",
    category: "Femme",
  },
  {
    id: 6,
    title: "Montre élégante",
    image: "https://images.unsplash.com/photo-1751437715301-4030182f4606?w=600&auto=format&fit=crop&q=60",
    price: "199€",
    review: "Très classe et robuste.",
    category: "Accessoires",
  },
];

const Home = () => {
  return (
    <div>
      {/* Section en haut pour "Notre Collection" */}
      <div
        className="text-center py-5 mb-4"
        style={{
          background: "#f1f3f6", // fond clair doux
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
          padding: "50px 20px",
        }}
      >
        <h1 style={{ fontWeight: "700", fontSize: "2.8rem", color: "#333" }}>
          Notre Collection
        </h1>
        <hr
          style={{
            width: "60px",
            borderTop: "3px solid #0d6efd",
            margin: "20px auto",
          }}
        />
        <p
          style={{
            fontSize: "1.1rem",
            color: "#555",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          Découvrez nos articles pour hommes, femmes et accessoires, sélectionnés
          avec soin pour vous offrir qualité et style.
        </p>
      </div>

      {/* Section collection */}
      <div className="container my-5">
        <Row>
          {collectionArticles.map((article) => (
            <Col md={4} sm={6} xs={12} key={article.id} className="mb-4">
              <Card
                className="shadow-sm h-100 border-0 hover-card rounded-4 overflow-hidden"
                style={{ transition: "transform 0.3s, box-shadow 0.3s" }}
              >
                <div className="position-relative">
                  <Card.Img
                    variant="top"
                    src={article.image}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                  <Badge
                    bg="info"
                    className="position-absolute top-0 start-0 m-3 py-2 px-3"
                    style={{ fontSize: "0.9rem", borderRadius: "12px" }}
                  >
                    {article.category}
                  </Badge>
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold">{article.title}</Card.Title>
                  <Card.Text className="text-primary fw-bold fs-5">
                    {article.price}
                  </Card.Text>
                  <Card.Text className="text-muted mt-auto mb-2">
                    <em>Avis :</em> {article.review}
                  </Card.Text>
                  <Button
                    variant="outline-primary"
                    className="mt-2"
                    style={{ borderRadius: "25px", fontWeight: "500" }}
                  >
                    Ajouter au panier
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Bouton livraison gratuite en bas */}
      <Container className="text-center my-5">
        <Button
          variant="success"
          size="lg"
          style={{
            borderRadius: "50px",
            padding: "0.6rem 1.5rem",
            fontWeight: "600",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          }}
        >
          🚚 Livraison gratuite dès 50€
        </Button>
      </Container>

      {/* Section catégories */}
      <Categories />

      {/* Styles hover pour les cards */}
      <style type="text/css">{`
        .hover-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  );
};

export default Home;
