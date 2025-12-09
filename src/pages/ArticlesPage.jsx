import React, { useEffect, useState } from "react";
import { Container, Card, Table, Button, Spinner, Form, Modal, Toast, ToastContainer } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ArticlesPage = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({ name: "", category: "", price: "", content: "", picture: "", file: null });
  const [toast, setToast] = useState({ show: false, message: "", variant: "success" });
  const [confirmDelete, setConfirmDelete] = useState({ show: false, articleId: null });

  // 🔹 Format date
  const formatDateTime = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return d.toLocaleDateString() + " à " + d.toLocaleTimeString();
  };

  // 🔹 Charger articles depuis backend
  const fetchArticles = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/article/all");
      const data = await res.json();
      setArticles(data);
    } catch (err) {
      console.error("Erreur chargement articles:", err);
      showToast("Impossible de charger les articles.", "danger");
    }
    setLoading(false);
  };

  useEffect(() => { fetchArticles(); }, []);

  // 🔹 Toast
  const showToast = (message, variant = "success") => {
    setToast({ show: true, message, variant });
    setTimeout(() => setToast({ ...toast, show: false }), 3000);
  };

  // 🔹 Demande confirmation de suppression
  const handleDelete = (id) => {
    setConfirmDelete({ show: true, articleId: id });
  };

  // 🔹 Supprimer article après confirmation
  const confirmDeleteArticle = async () => {
    const id = confirmDelete.articleId;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8000/api/article/delete/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setArticles(articles.filter(a => a.id !== id));
        showToast("Article supprimé avec succès !");
      } else {
        showToast(data.message || "Erreur lors de la suppression", "danger");
      }
    } catch (err) {
      console.error(err);
      showToast("Erreur serveur lors de la suppression", "danger");
    } finally {
      setConfirmDelete({ show: false, articleId: null });
    }
  };

  // 🔹 Modifier article
  const handleEdit = (article) => {
    setEditingArticle(article);
    setFormData({
      name: article.name,
      category: article.category,
      price: article.price,
      content: article.content,
      picture: article.picture,
      file: null
    });
  };

  // 🔹 Sauvegarder article avec possibilité d'importer une nouvelle image
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const formPayload = new FormData();
      formPayload.append("name", formData.name);
      formPayload.append("category", formData.category);
      formPayload.append("price", formData.price);
      formPayload.append("content", formData.content);
      if (formData.file) formPayload.append("image", formData.file); // nouveau fichier si présent

      const res = await fetch(`http://localhost:8000/api/article/update/${editingArticle.id}`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${token}` }, // ne pas mettre Content-Type pour multipart/form-data
        body: formPayload
      });

      const data = await res.json();
      if (res.ok) {
        const now = new Date();
        setArticles(articles.map(a =>
          a.id === editingArticle.id
            ? { ...a, ...data, updatedAt: now }
            : a
        ));
        setEditingArticle(null);
        showToast("Article modifié avec succès !");
      } else showToast(data.message || "Erreur lors de la modification", "danger");
    } catch (err) {
      console.error(err);
      showToast("Erreur serveur lors de la modification", "danger");
    }
  };

  return (
    <Container className="mt-4">
      <div className="mb-3">
        <Button
          onClick={() => navigate(-1)}
          style={{
            background: "#003263",
            border: "none",
            fontWeight: "bold",
            fontSize: "1rem",
            color: "#CC5502",
            padding: "0.5rem 1.2rem",
            borderRadius: "8px",
            transition: "0.3s"
          }}
          onMouseOver={e => e.currentTarget.style.opacity = 0.85}
          onMouseOut={e => e.currentTarget.style.opacity = 1}
        >
          ← Retour
        </Button>
      </div>

      <Card className="p-4 shadow-sm">
        <h4 className="fw-bold mb-3 text-center">📦 Liste des Articles</h4>

        {loading ? (
          <div className="text-center py-5"><Spinner animation="border" /></div>
        ) : (
          <Table bordered hover responsive>
            <thead>
              <tr>
                <th>Image</th>
                <th>Titre</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Date Publication</th>
                <th>Date Modification</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.length > 0 ? (
                articles.map(article => (
                  <tr key={article.id}>
                    <td>
                      {article.picture ? (
                        <img
                          src={article.picture.startsWith("http") ? article.picture : `http://localhost:8000/${article.picture}`}
                          alt={article.name}
                          style={{ width: 60, height: 60, objectFit: "cover", borderRadius: "4px" }}
                        />
                      ) : <span>-</span>}
                    </td>
                    <td>{article.name}</td>
                    <td>{article.category}</td>
                    <td>{article.price}</td>
                    <td>{formatDateTime(article.createdAt)}</td>
                    <td>{article.updatedAt && article.updatedAt !== article.createdAt ? formatDateTime(article.updatedAt) : "-"}</td>
                    <td>
                      <Button variant="warning" size="sm" className="me-2" onClick={() => handleEdit(article)}>Modifier</Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(article.id)}>Supprimer</Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="text-center py-3">Aucun article trouvé.</td></tr>
              )}
            </tbody>
          </Table>
        )}
      </Card>

      {/* Modal Modification */}
      <Modal show={editingArticle !== null} onHide={() => setEditingArticle(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Modifier Article</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={e => setFormData({ ...formData, file: e.target.files[0] })}
              />
              {formData.picture && !formData.file && (
                <img
                  src={formData.picture.startsWith("http") ? formData.picture : `http://localhost:8000/${formData.picture}`}
                  alt="Article actuel"
                  style={{ width: 80, height: 80, objectFit: "cover", marginTop: "0.5rem", borderRadius: "4px" }}
                />
              )}
              {formData.file && (
                <img
                  src={URL.createObjectURL(formData.file)}
                  alt="Nouvelle image"
                  style={{ width: 80, height: 80, objectFit: "cover", marginTop: "0.5rem", borderRadius: "4px" }}
                />
              )}
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Titre</Form.Label>
              <Form.Control value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Catégorie</Form.Label>
              <Form.Control value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Prix</Form.Label>
              <Form.Control value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setEditingArticle(null)}>Annuler</Button>
          <Button variant="primary" type="button" onClick={handleSave}>Enregistrer</Button>
        </Modal.Footer>
      </Modal>

      {/* Toasts */}
      <ToastContainer position="top-end" className="p-3">
        <Toast show={toast.show} bg={toast.variant} onClose={() => setToast({ ...toast, show: false })} delay={3000} autohide>
          <Toast.Body className="text-white">{toast.message}</Toast.Body>
        </Toast>

        {/* Toast confirmation suppression */}
        {confirmDelete.show && (
          <Toast show={true} bg="warning" onClose={() => setConfirmDelete({ show: false, articleId: null })} delay={5000} autohide>
            <Toast.Body className="text-dark d-flex justify-content-between align-items-center">
              Voulez-vous vraiment supprimer cet article ?
              <Button variant="danger" size="sm" onClick={confirmDeleteArticle}>Confirmer</Button>
            </Toast.Body>
          </Toast>
        )}
      </ToastContainer>
    </Container>
  );
};

export default ArticlesPage;
