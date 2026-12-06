import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<div className="p-8 text-center">Forgot Password Coming Soon</div>} />
        <Route path="/dashboard" element={<div className="p-8 text-center font-bold text-xl">Welcome to User Dashboard!</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;