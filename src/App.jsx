// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Signin from './pages/Signin';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import AstrologerList from "./pages/AstrologerList"; // the current screen

import Layout from "./components/Layout";import AstrologerProfile from "./pages/AstrologerProfile"; 
import './App.css';

// This wrapper component is needed to access useLocation
const AppWrapper = () => {
  const location = useLocation();

  // Define routes where background image should appear
  const authPages = ['/', '/signin', '/register', '/welcome'];

  // Apply background only to those pages
  const isAuthPage = authPages.includes(location.pathname);
  const containerClass = isAuthPage ? 'auth-bg' : 'normal-bg';

  return (
    <div className={containerClass}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/astrologers" element={<AstrologerList />} />
         <Route path="/"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route path="/astrologers/:id" element={<AstrologerProfile />} />
      </Routes>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
