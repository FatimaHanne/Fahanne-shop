import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaTruck } from "react-icons/fa";

const FreeDeliveryBanner = () => {
  return (
    <Container className="my-4">
      <Row className="justify-content-center">
        <Col md={10}>
          <div
            className="d-flex align-items-center justify-content-center p-4 rounded-4 shadow-lg text-white"
            style={{
              background: "linear-gradient(90deg, #4caf50, #81c784)",
              fontSize: "1.2rem",
              fontWeight: "600",
              gap: "15px",
            }}
          >
            <FaTruck size={30} />
            Livraison <span style={{ fontWeight: "bold" }}>GRATUITE</span> dès 50€
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default FreeDeliveryBanner;
