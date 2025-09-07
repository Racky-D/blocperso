import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, AuthContext } from "../context/AuthContext";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/Dashboard";
import Articles from "../pages/Articles";
import Friends from "../pages/Friends";
import Footer from "../components/Footer";

function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

// Layout qui gère l'affichage conditionnel de Navbar/Footer
function Layout({ children }) {
  const location = useLocation();
  const hideNavFooter = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideNavFooter && <Navbar />}
      <div className={!hideNavFooter ? "pt-20" : ""}>
        {children}
      </div>
      {!hideNavFooter && <Footer />}
    </>
  );
}

export default function AppRoutes() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/articles"
              element={
                <PrivateRoute>
                  <Articles />
                </PrivateRoute>
              }
            />
            <Route
              path="/friends"
              element={
                <PrivateRoute>
                  <Friends />
                </PrivateRoute>
              }
            />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}
