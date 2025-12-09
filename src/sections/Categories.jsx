import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaTshirt, FaFemale, FaShoePrints, FaShoppingBag } from "react-icons/fa";


const Categories = () => {
  const categories = [
    { icon: <FaTshirt size={40} />, title: "Hommes" },
    { icon: <FaFemale size={40} />, title: "Femmes" },
    { icon: <FaShoePrints size={40} />, title: "Chaussures" },
    { icon: <FaShoppingBag size={40} />, title: "Accessoires" },
  ];

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Nos Catégories</h2>
      <Row className="g-4 justify-content-center">
        {categories.map((cat, index) => (
          <Col key={index} xs={6} sm={6} md={3}>
            <Card className="text-center h-100 shadow-sm">
              <Card.Body>
                <div className="mb-3">{cat.icon}</div>
                <Card.Title>{cat.title}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Categories;
