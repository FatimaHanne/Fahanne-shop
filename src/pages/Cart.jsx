import React, { useState, useEffect } from "react";
import { Button, Table, Card, Row, Col, ToastContainer, Toast, Image } from "react-bootstrap";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [showToast, setShowToast] = useState(false);

  // Charger le panier
  const loadCart = () => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    const totalPrice = storedCart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  };

  useEffect(() => {
    loadCart();

    const handleStorageChange = () => loadCart();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Passer la commande
  const handleOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Veuillez vous connecter pour passer la commande !");

    try {
      // Envoyer chaque article au backend
      for (const item of cart) {
        await fetch("http://localhost:8000/api/order/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nom: user.nom || user.prenom,
            prenom: user.prenom,
            email: user.email,
            phone: user.phone,
            articleId: item.id,
            image: item.picture || null
          })
        });
      }

      // Vider le panier après commande
      localStorage.removeItem("cart");
      setCart([]);
      setTotal(0);

      // Afficher toast de succès
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error("Erreur lors de la commande :", error);
      alert("Impossible de passer la commande !");
    }
  };

  return (
    <>
      <Card className="p-4 my-5 shadow-sm">
        <h2 className="mb-4">Mon Panier</h2>

        {cart.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          <>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Article</th>
                  <th>Prix</th>
                  <th>Quantité</th>
                  <th>Sous-total</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <Image
                        src={item.picture} 
                        alt={item.name}
                        fluid
                        style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.price} €</td>
                    <td>{item.quantity}</td>
                    <td>{(item.price * item.quantity).toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <Row className="mt-3">
              <Col>
                <h4>Total : {total.toFixed(2)} €</h4>
              </Col>
              <Col className="text-end">
                <Button
                  onClick={handleOrder}
                  style={{ backgroundColor: "#E47113", border: "none" }}
                >
                  Commander
                </Button>
              </Col>
            </Row>
          </>
        )}
      </Card>

      {/* Toast moderne */}
      <ToastContainer position="top-end" className="p-3" style={{ zIndex: 9999 }}>
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={3000}
          autohide
          className="shadow"
          style={{
            backgroundColor: "#28a745",
            color: "white",
            borderRadius: "10px",
            boxShadow: "0 0 15px rgba(0,0,0,0.2)",
            animation: showToast ? "slideIn 0.5s" : "slideOut 0.5s",
          }}
        >
          <Toast.Header
            closeButton={true}
            style={{ backgroundColor: "#28a745", color: "white" }}
          >
            <strong className="me-auto">Commande</strong>
          </Toast.Header>
          <Toast.Body className="text-white">
            Votre commande a été prise en charge !
          </Toast.Body>
        </Toast>
      </ToastContainer>

      {/* Animation CSS pour le toast */}
      <style type="text/css">
        {`
          @keyframes slideIn {
            0% { transform: translateX(100%); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideOut {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(100%); opacity: 0; }
          }
        `}
      </style>
    </>
  );
};

export default Cart;
