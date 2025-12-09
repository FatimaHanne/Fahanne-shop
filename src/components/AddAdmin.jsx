import React, { useState } from "react";
import { Card, Form, Row, Col, Button, Alert } from "react-bootstrap";

const AddAdmin = ({ onAdminAdded }) => {
  const [newAdmin, setNewAdmin] = useState({
    prenom: "",
    email: "",
    password: "",
    phone: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    setMessage(""); 
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8000/api/user/add-admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(newAdmin)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setNewAdmin({ prenom: "", email: "", password: "", phone: "" });
        if (onAdminAdded) onAdminAdded(data.admin); // met à jour la liste
      } else {
        setError(data.message || "Erreur lors de l'ajout");
      }
    } catch (err) {
      console.error(err);
      setError("Erreur serveur");
    }
  };

  return (
    <Card className="mb-4 p-3 shadow-sm">
      <h5>Ajouter un Admin</h5>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleAddAdmin}>
        <Row className="mb-2">
          <Col md={3}>
            <Form.Control
              placeholder="Nom"
              value={newAdmin.prenom}
              onChange={e => setNewAdmin({ ...newAdmin, prenom: e.target.value })}
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="email"
              placeholder="Email"
              value={newAdmin.email}
              onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })}
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="password"
              placeholder="Mot de passe"
              value={newAdmin.password}
              onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })}
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              placeholder="Téléphone (optionnel)"
              value={newAdmin.phone}
              onChange={e => setNewAdmin({ ...newAdmin, phone: e.target.value })}
            />
          </Col>
        </Row>
        <Button type="submit">Ajouter Admin</Button>
      </Form>
    </Card>
  );
};

export default AddAdmin;
