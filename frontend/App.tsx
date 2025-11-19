
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// User pages
import Login from './pages/Login';
import Register from './pages/Register';

import Profile from './pages/Profile';

// Admin pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';


const App = () => {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
