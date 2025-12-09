import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#343a40", color: "white", padding: "20px 0" }}>
      <Container>
        <Row className="mb-3">
          <Col className="text-center">
            <a href="#about" style={{ color: "white", margin: "0 10px" }}>À propos</a> |
            <a href="#contact" style={{ color: "white", margin: "0 10px" }}>Contact</a> |
            <a href="#cgv" style={{ color: "white", margin: "0 10px" }}>CGV</a>
          </Col>
        </Row>
        <Row>
          <Col className="text-center">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "white", margin: "0 10px" }}>
              <FaFacebook size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "white", margin: "0 10px" }}>
              <FaInstagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "white", margin: "0 10px" }}>
              <FaTwitter size={20} />
            </a>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col className="text-center">
            &copy; {new Date().getFullYear()} Fahann Shop. Tous droits réservés.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
