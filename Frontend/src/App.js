import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './Pages/HomePage';
import Programpage from './Pages/ProgramePage';
import PreparePage from './Pages/PreparePage';
import AboutPage from './Pages/AboutPage';
import ContactPage from './Pages/ContactPage';
import MycoursePage from './Pages/MycoursePage';
import RegisterPage from './Pages/RegisterPage';
import LoginPage from './Pages/LoginPage';
import AdminPage from './Pages/AdminPage';
import AdminCoursePage from './Pages/AdminCoursePage';
import AdminUserPage from './Pages/AdminUserPage';
import AdminContactPage from './Pages/AdminContactPage';
import AdminPaymentsPage from './Pages/AdminPaymentsPage';
import AdminRegisterPage from './Pages/AdminRegisterPage';
import PrivateRoute from './Components/PrivateRoute';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<HomePage />} />
        <Route path="/singles-multi-feed-program" element={<Programpage />} />
        <Route path="/prepare-like-a-pro" element={<PreparePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/mycourse" element={<MycoursePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/admin" element={<PrivateRoute element={<AdminPage />} />} />
        <Route path="/admin/courses" element={<PrivateRoute element={<AdminCoursePage />} />} />
        <Route path="/admin/users" element={<PrivateRoute element={<AdminUserPage />} />} />
        <Route path="/admin/contacts" element={<PrivateRoute element={<AdminContactPage />} />} />
        <Route path="/admin/payments" element={<PrivateRoute element={<AdminPaymentsPage />} />} />
        <Route path="/admin/register" element={<PrivateRoute element={<AdminRegisterPage />} />} />



      </Routes>
    </Router>
  );
}

export default App;
