import React, { useState, useEffect } from "react";
import { Container, Card, Form, Button, Row, Col, Badge, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


const Admin = () => {
  const [admins, setAdmins] = useState([]);
  const [articlesCount, setArticlesCount] = useState(0);
  const [commentsCount, setCommentsCount] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [newAdmin, setNewAdmin] = useState({ prenom: "", email: "", password: "", phone: "" });
  const [newArticle, setNewArticle] = useState({ name: "", price: "", category: "", image: null });
  const [userRole, setUserRole] = useState("");
  const [ordersCount, setOrdersCount] = useState(0);
  const navigate = useNavigate();


  // Récupérer le rôle utilisateur
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setUserRole(user.role);
  }, []);

  // Fetch admins (admin principal uniquement)
  useEffect(() => {
    if (userRole === "adminPrincipal") {
      const fetchAdmins = async () => {
        try {
          const res = await fetch("http://localhost:8000/api/user/all");
          const data = await res.json();
          setAdmins(data.filter(u => u.role === "admin"));
        } catch (err) {
          console.error(err);
        }
      };
      fetchAdmins();
    }
  }, [userRole]);

  // Fetch statistiques
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const resArticles = await fetch("http://localhost:8000/api/article/all");
        const articles = await resArticles.json();
        setArticlesCount(articles.length);

        const resComments = await fetch("http://localhost:8000/api/comment/all");
        const comments = await resComments.json();
        setCommentsCount(comments.length);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  // 🔥 Fetch commandes globales dans localStorage
  useEffect(() => {
    let totalOrders = 0;

    for (let key in localStorage) {
      if (key.startsWith("orders_")) {
        const storedOrders = JSON.parse(localStorage.getItem(key)) || [];
        totalOrders += storedOrders.length;
      }
    }

    setOrdersCount(totalOrders);
  }, []);

  // Ajouter un admin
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
        body: JSON.stringify(newAdmin),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setAdmins([...admins, data.admin]);
        setNewAdmin({ prenom: "", email: "", password: "", phone: "" });
      } else {
        setError(data.message || "Erreur lors de l'ajout");
      }
    } catch (err) {
      console.error(err);
      setError("Erreur serveur");
    }
  };

  // Ajouter un article
  const handleAddArticle = async () => {
    if (!newArticle.name || !newArticle.price || !newArticle.category || !newArticle.image) {
      setError("Veuillez remplir tous les champs et ajouter une image !");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", newArticle.name);
      formData.append("price", newArticle.price);
      formData.append("category", newArticle.category);
      formData.append("image", newArticle.image);

      // Champs obligatoires backend
      formData.append("brand", "MarqueTest");
      formData.append("content", "Description test");
      formData.append("status", true);
      formData.append("stock", 10);
      formData.append("isVerified", false);

      const res = await fetch("http://localhost:8000/api/article/add", {
        method: "POST",
        body: formData
      });

      const addedArticle = await res.json();
      if (!res.ok) {
        setError(addedArticle.message || "Erreur lors de l'ajout !");
        return;
      }

      setArticlesCount(prev => prev + 1);
      setMessage("Article ajouté avec succès !");
      setError("");
      setNewArticle({ name: "", price: "", category: "", image: null });
    } catch (err) {
      console.error(err);
      setError("Erreur serveur lors de l'ajout !");
    }
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 text-primary">🔑 Espace Admin</h2>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      {/* STATISTIQUES */}
      <Row className="mb-4">
        {userRole === "adminPrincipal" && (
          <Col md={3}>
            <Card className="shadow-sm text-center border-info p-3" 
             style={{ cursor: "pointer" }}
             onClick={() => navigate("/admin-list")}
            >
              <h5>Nombre d'Admins</h5>
              <Badge bg="info" className="p-2 fs-5">{admins.length}</Badge>
            </Card>
          </Col>
        )}

        <Col md={3}>
          <Card className="shadow-sm text-center border-success p-3" style={{ cursor: "pointer" }} onClick={() => navigate("/articles/manage")}>
            <h5>Nombre d'Articles</h5>
            <Badge bg="success" className="p-2 fs-5">{articlesCount}</Badge>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow-sm text-center border-success p-3" style={{ cursor: "pointer" }} onClick={() => navigate("/commandes/manage")}>
            <h5>Nombre de Commandes</h5>
            <Badge bg="success" className="p-2 fs-5">{ordersCount}</Badge>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow-sm text-center border-warning p-3">
            <h5>Nbr de Commentaires</h5>
            <Badge bg="warning" className="p-2 fs-5">{commentsCount}</Badge>
          </Card>
        </Col>
      </Row>

      {/* AJOUT ADMIN */}
      {userRole === "adminPrincipal" && (
        <Card className="mb-4 p-4 shadow-sm border-primary">
          <h5 className="mb-3">Ajouter un Admin</h5>
          <Form onSubmit={handleAddAdmin}>
            <Row className="g-2">
              <Col md={3}><Form.Control placeholder="Nom" value={newAdmin.prenom} onChange={e => setNewAdmin({ ...newAdmin, prenom: e.target.value })} required /></Col>
              <Col md={3}><Form.Control type="email" placeholder="Email" value={newAdmin.email} onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })} required /></Col>
              <Col md={3}><Form.Control type="password" placeholder="Mot de passe" value={newAdmin.password} onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })} required /></Col>
              <Col md={3}><Form.Control placeholder="Téléphone" value={newAdmin.phone} onChange={e => setNewAdmin({ ...newAdmin, phone: e.target.value })} /></Col>
            </Row>
            <Button type="submit" className="mt-3" variant="primary">Ajouter Admin</Button>
          </Form>
        </Card>
      )}

      {/* AJOUT ARTICLE */}
      <Card className="shadow-sm mb-4 p-4 border-success">
        <h5 className="mb-3 text-success">Ajouter un Article</h5>
        <Row className="g-2 mb-3">
          <Col md={3}><Form.Control placeholder="Nom" value={newArticle.name} onChange={e => setNewArticle({ ...newArticle, name: e.target.value })} /></Col>
          <Col md={2}><Form.Control type="number" placeholder="Prix" value={newArticle.price} onChange={e => setNewArticle({ ...newArticle, price: e.target.value })} /></Col>
          <Col md={3}><Form.Control placeholder="Catégorie" value={newArticle.category} onChange={e => setNewArticle({ ...newArticle, category: e.target.value })} /></Col>
          <Col md={3}><Form.Control placeholder="Marque" value={newArticle.brand} onChange={e => setNewArticle({ ...newArticle, brand: e.target.value })} /></Col>
          <Col md={4}><Form.Control type="file" onChange={e => setNewArticle({ ...newArticle, image: e.target.files[0] })} /></Col>
        </Row>
        <Button onClick={handleAddArticle} variant="success">Ajouter Article</Button>
      </Card>

      {/* SIMPLE ADMIN */}
      {userRole === "admin" && (
        <Card className="shadow-sm p-4 text-center border-info">
          <h5>Gérer les fonctionnalités</h5>
          <p>Vous pouvez gérer les articles et les avis des clients.</p>
          <Button variant="primary" className="me-2">Voir Avis</Button>
          <Button variant="secondary">Modifier Articles</Button>
        </Card>
      )}
    </Container>
  );
};

export default Admin;
