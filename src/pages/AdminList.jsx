import React, { useEffect, useState } from "react";
import { Container, Card, Table, Button, Badge, Spinner, Form, Modal, Toast, ToastContainer } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminList = () => {
  const navigate = useNavigate();

  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [formData, setFormData] = useState({ nom: "", prenom: "", email: "", phone: "" });
  const [toast, setToast] = useState({ show: false, message: "", variant: "success" });

  // 🔥 Formater date + heure
  const formatDateTime = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return d.toLocaleDateString() + " à " + d.toLocaleTimeString();
  };

  // 📌 Charger les admins depuis la base
  const fetchAdmins = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/user/all");
      const data = await res.json();
      setAdmins(data.filter((u) => u.role === "admin"));
    } catch (err) {
      console.error("Erreur chargement admins:", err);
      showToast("Impossible de charger les admins.", "danger");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // 🔹 Afficher un toast
  const showToast = (message, variant = "success") => {
    setToast({ show: true, message, variant });
    setTimeout(() => setToast({ ...toast, show: false }), 3000); // disparaît après 3s
  };

  // 🔹 Supprimer un admin
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet admin ?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8000/api/user/delete/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok) {
        setAdmins(admins.filter((a) => a.id !== id));
        showToast("Admin supprimé avec succès !");
      } else {
        showToast(data.message || "Erreur lors de la suppression", "danger");
      }
    } catch (err) {
      console.error(err);
      showToast("Erreur serveur lors de la suppression", "danger");
    }
  };

  // 🔹 Ouvrir le modal de modification
  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setFormData({ nom: admin.nom, prenom: admin.prenom, email: admin.email, phone: admin.phone });
  };

  // 🔹 Enregistrer les modifications
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8000/api/user/update/${editingAdmin.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok) {
        const now = new Date();
        setAdmins(admins.map((a) => (
          a.id === editingAdmin.id 
            ? { ...a, ...formData, updatedAt: now } 
            : a
        )));
        setEditingAdmin(null);
        showToast("Admin modifié avec succès !");
      } else {
        showToast(data.message || "Erreur lors de la modification", "danger");
      }
    } catch (err) {
      console.error(err);
      showToast("Erreur serveur lors de la modification", "danger");
    }
  };

  return (
    <Container className="mt-4">
      {/* Flèche de retour stylisée avec dégradé */}
      <div className="mb-3">
        <Button 
          onClick={() => navigate(-1)}
          style={{
            background: " #003263",
            border: "none",
            fontWeight: "bold",
            fontSize: "1rem",
            color: " #CC5502",
            padding: "0.5rem 1.2rem",
            borderRadius: "8px",
            transition: "0.3s",
          }}
          onMouseOver={e => e.currentTarget.style.opacity = 0.85}
          onMouseOut={e => e.currentTarget.style.opacity = 1}
        >
          ← Retour
        </Button>
      </div>

      <Card className="p-4 shadow-sm">
        <h4 className="fw-bold mb-3 text-center">👨‍💼 Liste des Administrateurs</h4>

        <h6 className="mb-3 text-end">
          Total admins :
          <Badge bg="info" className="ms-2">{admins.length}</Badge>
        </h6>

        {loading ? (
          <div className="text-center py-5"><Spinner animation="border" /></div>
        ) : (
          <Table bordered hover responsive>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Date & Heure ajout</th>
                <th>Dernière modification</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.length > 0 ? (
                admins.map((admin) => (
                  <tr key={admin.id}>
                    <td>{admin.nom}</td>
                    <td>{admin.prenom}</td>
                    <td>{admin.email}</td>
                    <td>{admin.phone}</td>
                    <td>{formatDateTime(admin.createdAt)}</td>
                    <td>{formatDateTime(admin.updatedAt)}</td>
                    <td>
                      <Button variant="warning" size="sm" className="me-2" onClick={() => handleEdit(admin)}>
                        Modifier
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(admin.id)}>
                        Supprimer
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-3">Aucun admin trouvé.</td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
      </Card>

      {/* Modal Modification */}
      <Modal show={editingAdmin !== null} onHide={() => setEditingAdmin(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Modifier Admin</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                value={formData.nom}
                onChange={e => setFormData({ ...formData, nom: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Prénom</Form.Label>
              <Form.Control
                value={formData.prenom}
                onChange={e => setFormData({ ...formData, prenom: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Téléphone</Form.Label>
              <Form.Control
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setEditingAdmin(null)}>Annuler</Button>
          <Button variant="primary" onClick={handleSave}>Enregistrer</Button>
        </Modal.Footer>
      </Modal>

      {/* Toasts */}
      <ToastContainer position="top-end" className="p-3">
        <Toast show={toast.show} bg={toast.variant} onClose={() => setToast({ ...toast, show: false })} delay={3000} autohide>
          <Toast.Body className="text-white">{toast.message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
};

export default AdminList;
