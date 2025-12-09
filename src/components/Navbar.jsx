import React, { useState, useEffect } from "react";
import { Navbar, Container, Nav, Badge, Button, Dropdown } from "react-bootstrap";
import { FaUserCircle, FaShoppingCart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/fahannshop.png";

const Header = () => {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Charger l'utilisateur depuis localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Charger le nombre d'articles dans le panier
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(storedCart.length);

    // Écouter les changements du localStorage (au cas où on ajoute un article depuis ArticleDetails)
    const handleStorageChange = () => {
      const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(updatedCart.length);
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm" bg="light">
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/">
          <img
            src={logo}
            alt="FaHanne Shop"
            style={{
              height: "50px",
              objectFit: "contain",
              filter: "brightness(100%)",
            }}
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto fw-semibold">
            <Nav.Link as={Link} to="/" style={{ color: "#053463" }}>
              Accueil
            </Nav.Link>
            <Nav.Link as={Link} to="/articles" style={{ color: "#053463" }}>
              Articles
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" style={{ color: "#053463" }}>
              Contact
            </Nav.Link>

            {/* Admin */}
            {user && (user.role === "admin" || user.role === "adminPrincipal") && (
              <Nav.Link as={Link} to="/admin" style={{ color: "#E47113" }} className="fw-bold">
                Admin
              </Nav.Link>
            )}
          </Nav>

          {/* Icônes droites */}
          <Nav className="d-flex align-items-center">
            <Nav.Link href="#" className="fs-5 me-lg-2" style={{ color: "#E47113" }}>
              <FaSearch />
            </Nav.Link>

            {user ? (
              <Dropdown align="end" className="me-lg-2">
                <Dropdown.Toggle
                  variant="link"
                  className="text-decoration-none fs-5"
                  style={{ color: "#E47113" }}
                >
                  <FaUserCircle /> {user.name}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/profile">
                    Mon profil
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/orders">
                    Mes commandes
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} style={{ color: "#dc3545" }}>
                    Déconnexion
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Button
                  as={Link}
                  to="/login"
                  variant="outline"
                  className="me-2 rounded-3"
                  style={{ color: "#053463", borderColor: "#053463" }}
                >
                  Connexion
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  className="me-2 rounded-3"
                  style={{ backgroundColor: "#E47113", border: "none", color: "white" }}
                >
                  Inscription
                </Button>
              </>
            )}

            {/* Panier */}
            <Nav.Link as={Link} to="/cart" className="position-relative fs-5" style={{ color: "#E47113" }}>
              <FaShoppingCart />
              {cartCount > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
