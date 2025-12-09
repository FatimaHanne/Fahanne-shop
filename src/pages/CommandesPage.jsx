import React, { useEffect, useState } from "react";
import { Container, Card, Table, Spinner, Button, Image } from "react-bootstrap";

const CommandePage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [validatedOrders, setValidatedOrders] = useState({}); // id => true/false

  useEffect(() => {
    const allOrders = [];

    // Récupérer toutes les commandes depuis localStorage
    for (let key in localStorage) {
      if (key.startsWith("orders_")) {
        const storedOrders = JSON.parse(localStorage.getItem(key)) || [];
        allOrders.push(...storedOrders);
      }
    }

    // Trier par date croissante (la plus ancienne en premier)
    allOrders.sort((a, b) => new Date(a.date) - new Date(b.date));
    setOrders(allOrders);

    // Charger commandes validées depuis localStorage
    const savedValidated = JSON.parse(localStorage.getItem("validatedOrders")) || {};
    setValidatedOrders(savedValidated);

    setLoading(false);
  }, []);

  const formatDateTime = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString();
  };

  const handleValidate = (orderId) => {
    const updated = { ...validatedOrders, [orderId]: true };
    setValidatedOrders(updated);
    localStorage.setItem("validatedOrders", JSON.stringify(updated));
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 text-primary">🛒 Liste des Commandes</h2>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : orders.length === 0 ? (
        <Card className="p-4 text-center">Aucune commande pour le moment.</Card>
      ) : (
        <Card className="p-4 shadow-sm">
          <Table bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Nom & Prénom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Date de la commande</th>
                <th>Validation</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => {
                const isValidated = validatedOrders[order.id];
                return (
                  <tr
                    key={order.id || index}
                    style={isValidated ? { backgroundColor: "#f0f0f0" } : {}}
                  >
                    <td>{index + 1}</td>
                    <td>
                      {order.article?.picture ? (
                        <Image
                          src={order.article.picture}
                          alt={order.article.name}
                          rounded
                          style={{ width: 60, height: 60, objectFit: "cover" }}
                        />
                      ) : (
                        <span>-</span>
                      )}
                    </td>
                    <td>{order.user?.nom} {order.user?.prenom}</td>
                    <td>{order.user?.email}</td>
                    <td>{order.user?.phone}</td>
                    <td>{formatDateTime(order.date)}</td>
                    <td>
                      {isValidated ? (
                        <Button variant="success" disabled>Déjà validé</Button>
                      ) : (
                        <Button variant="primary" onClick={() => handleValidate(order.id)}>Valider</Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Card>
      )}
    </Container>
  );
};

export default CommandePage;
