import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import ArticleDetails from "./pages/ArticleDetails";
import Commande from "./pages/Commande";
import Cart from "./pages/Cart";
import AdminList from "./pages/AdminList";
import { ArticlesProvider } from "./context/ArticlesContext";
import PrivateRoute from "./components/PrivateRoute";
import ArticlesPage from './pages/ArticlesPage.jsx';
import CommandesPage from './pages/CommandesPage.jsx';
const App = () => {
  return (
    <ArticlesProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/manage"element={<ArticlesPage />} />
          <Route path="/commandes/manage"element={<CommandesPage />} />
          <Route path="/article/:id" element={<ArticleDetails />} />
          <Route path="/orders" element={<Commande />} />
          <Route path="/admin-list" element={<AdminList />} />
          <Route path="/cart" element={<Cart />} />
          <Route 
            path="/admin" 
            element={
              <PrivateRoute allowedRoles={["admin", "adminPrincipal"]}>
                <Admin />
              </PrivateRoute>
            } 
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer />
      </Router>
    </ArticlesProvider>
  );
};

export default App;
