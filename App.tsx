import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Room from './pages/Room';
import Learn from './pages/Learn';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import RoomManager from './pages/admin/RoomManager';
import RoomEditor from './pages/admin/RoomEditor';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
};

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <Layout>{children}</Layout>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Student Routes */}
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/learn" element={<ProtectedRoute><Learn /></ProtectedRoute>} />
      <Route path="/room/:id" element={<ProtectedRoute><Room /></ProtectedRoute>} />
      <Route path="/compete" element={<ProtectedRoute><div className="text-center mt-20 text-retro-pink font-pixel text-2xl animate-pulse">Coming Soon to HackSim v3.0</div></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><div className="text-center mt-20 text-retro-green font-mono">System Configuration Locked.</div></ProtectedRoute>} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/rooms" element={<AdminRoute><RoomManager /></AdminRoute>} />
      <Route path="/admin/rooms/new" element={<AdminRoute><RoomEditor /></AdminRoute>} />
      <Route path="/admin/rooms/edit/:id" element={<AdminRoute><RoomEditor /></AdminRoute>} />
      <Route path="/admin/users" element={<AdminRoute><div className="p-8 text-center text-red-500 border border-red-500 rounded bg-red-900/10">User Database Classified</div></AdminRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
