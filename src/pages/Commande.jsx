import React, { useState, useEffect } from "react";
import { Table, Card, Badge, Container, Row, Col } from "react-bootstrap";

const Commande = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Veuillez vous connecter pour voir vos commandes !");
      return;
    }

    const ordersKey = `orders_${user.id}`;
    const storedOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];
    setOrders(storedOrders);
  }, []);

  const totalPrice = orders.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  if (orders.length === 0) {
    return (
      <Container className="my-5">
        <Card className="shadow-sm p-4 text-center">
          <h2 className="mb-3">Mes Commandes</h2>
          <p>Vous n'avez encore passé aucune commande.</p>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center">Mes Commandes</h2>

      {orders.map((item, index) => (
        <Card className="mb-3 shadow-sm" key={index}>
          <Row className="align-items-center p-3">
            <Col md={3}>
              <img
                src={item.picture || "https://via.placeholder.com/150"}
                alt={item.name}
                className="img-fluid rounded"
                style={{ maxHeight: "150px", objectFit: "cover" }}
              />
            </Col>
            <Col md={6}>
              <h5 className="fw-bold">{item.name}</h5>
              <p className="mb-1">Prix unitaire : <span className="text-success">{item.price} €</span></p>
              <p className="mb-1">Quantité : <Badge bg="info">{item.quantity}</Badge></p>
              <p className="mb-0">Sous-total : <span className="fw-semibold">{(item.price * item.quantity).toFixed(2)} €</span></p>
            </Col>
          </Row>
        </Card>
      ))}

      <Card className="shadow-sm p-3 text-end">
        <h4>Total : <span className="text-success">{totalPrice} €</span></h4>
      </Card>
    </Container>
  );
};

export default Commande;
