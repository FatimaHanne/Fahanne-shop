import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaStar, FaShoppingCart } from "react-icons/fa";

const NewProducts = () => {
  const products = [
    { img: "https://source.unsplash.com/200x200/?shirt", title: "Produit 1", price: "49.99€", rating: 4.5 },
    { img: "https://source.unsplash.com/200x200/?dress", title: "Produit 2", price: "39.99€", rating: 4.8 },
    { img: "https://source.unsplash.com/200x200/?shoes", title: "Produit 3", price: "59.99€", rating: 4.2 },
    { img: "https://source.unsplash.com/200x200/?bag", title: "Produit 4", price: "29.99€", rating: 4.9 },
  ];

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>⭐ Nouveautés</h2>
        <Button variant="link">Voir tout →</Button>
      </div>

      <Row className="g-4">
        {products.map((prod, index) => (
          <Col key={index} xs={12} sm={6} md={3}>
            <Card className="text-center h-100 shadow-sm">
              <Card.Img variant="top" src={prod.img} />
              <Card.Body>
                <Card.Title>{prod.title}</Card.Title>
                <Card.Text>{prod.price}</Card.Text>
                <Card.Text>
                  {Array.from({ length: Math.floor(prod.rating) }, (_, i) => (
                    <FaStar key={i} color="#FFD700" />
                  ))}
                  {prod.rating % 1 !== 0 && <FaStar color="#FFD700" style={{ opacity: 0.5 }} />}
                </Card.Text>
                <Button variant="primary">
                  <FaShoppingCart /> Ajouter
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default NewProducts;
