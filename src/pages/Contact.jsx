import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <div style={{ backgroundColor: "#f8f9fa" }}>
      {/* Header Section */}
      <div
        className="py-5 text-white text-center"
        style={{ backgroundColor: "#053463" }}
      >
        <h2 className="fw-bold">Contactez-nous</h2>
        <p>Nous restons à votre service pour toute information</p>
      </div>

      <Container className="py-5">
        <Row className="gy-4">
          
          {/* Contact Form */}
          <Col md={6}>
            <Card className="shadow rounded-4 border-0">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-3">Envoyez-nous un message</h4>

                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Nom complet</Form.Label>
                    <Form.Control
                      className="rounded-3"
                      type="text"
                      placeholder="Votre nom"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      className="rounded-3"
                      type="email"
                      placeholder="email@exemple.com"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      className="rounded-3"
                      placeholder="Écrivez votre message ici..."
                    />
                  </Form.Group>

                  <Button
                    className="w-100 rounded-3 fw-bold"
                    style={{ backgroundColor: "#E47113", border: "none" }}
                  >
                    Envoyer
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Information */}
          <Col md={6}>
            <Card className="shadow rounded-4 border-0">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4">Nos coordonnées</h4>

                <p>
                  <FaMapMarkerAlt className="me-2" style={{ color: "#E47113" }} />
                  <strong>Adresse :</strong> Liberté 6, Dakar, Sénégal
                </p>

                <p>
                  <FaPhone className="me-2" style={{ color: "#E47113" }} />
                  <strong>Téléphone :</strong> +221 75 901 15 45
                </p>

                <p>
                  <FaEnvelope className="me-2" style={{ color: "#E47113" }} />
                  <strong>Email :</strong> contact@fahanneshop.com
                </p>

                <p>
                  <FaClock className="me-2" style={{ color: "#E47113" }} />
                  <strong>Horaires :</strong> Lun - Sam | 9h - 19h
                </p>

                <hr />

                <h5 className="fw-bold mb-2">Notre emplacement</h5>
                <div className="rounded shadow-sm overflow-hidden">
                  <iframe
                    title="map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.567741!2d-17.465!3d14.693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0!2sLibert%C3%A9%206!5e0!3m2!1sen!2ssn!4v000000"
                    width="100%"
                    height="250"
                    style={{ border: "0" }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
