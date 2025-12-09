import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { FaUser, FaEnvelope, FaLock, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    prenom: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (formData.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prenom: formData.prenom,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "/login";
        }, 2000);
      } else {
        setError(data.message || "Une erreur est survenue");
      }
    } catch (err) {
      console.error("Erreur inscription:", err);
      setError("Impossible de créer le compte. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={7} lg={6}>
          <Card className="shadow-lg rounded-4 border-0">
            <Card.Body className="p-5">
              <div className="text-center mb-4">
                <h2 className="fw-bold" style={{ color: "#053463" }}>Créer un compte</h2>
                <p className="text-muted">Rejoignez FaHanne Shop</p>
              </div>

              {error && <Alert variant="danger" dismissible onClose={() => setError("")}>{error}</Alert>}
              {success && <Alert variant="success">Compte créé avec succès ! Redirection...</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">
                    <FaUser className="me-2" style={{ color: "#E47113" }} /> Nom complet
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="prenom"
                    placeholder="Votre nom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    className="rounded-3"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">
                    <FaEnvelope className="me-2" style={{ color: "#E47113" }} /> Email
                  </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="exemple@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="rounded-3"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">
                    <FaPhone className="me-2" style={{ color: "#E47113" }} /> Téléphone (optionnel)
                  </Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="+221 XX XXX XX XX"
                    value={formData.phone}
                    onChange={handleChange}
                    className="rounded-3"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">
                    <FaLock className="me-2" style={{ color: "#E47113" }} /> Mot de passe
                  </Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="rounded-3"
                  />
                  <Form.Text className="text-muted">Au moins 6 caractères</Form.Text>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">
                    <FaLock className="me-2" style={{ color: "#E47113" }} /> Confirmer le mot de passe
                  </Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="rounded-3"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Check
                    type="checkbox"
                    label={<span>J'accepte les <Link to="/terms" style={{ color: "#E47113" }}>conditions d'utilisation</Link></span>}
                    required
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 py-2 fw-semibold rounded-3"
                  style={{ backgroundColor: "#E47113", border: "none" }}
                  disabled={loading}
                >
                  {loading ? "Création du compte..." : "S'inscrire"}
                </Button>
              </Form>

              <hr className="my-4" />

              <p className="text-center text-muted">
                Déjà un compte ? <Link to="/login" style={{ color: "#053463", fontWeight: "600" }}>Se connecter</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
