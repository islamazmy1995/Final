import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import MainLayout from './MainLayout';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ATSAnalyzePage from './pages/ATSAnalyzePage';
import JobMatchPage from './pages/JobMatchPage';
import CVEditorPage from './pages/CVEditorPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* مسارات عامة (بدون Navbar/Footer) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* مسارات تستخدم الـ MainLayout (مع Navbar/Footer) */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            
            {/* مسارات محمية */}
            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/analyzer" element={<ATSAnalyzePage />} />
              <Route path="/dashboard/jobs" element={<JobMatchPage />} />
              <Route path="/dashboard/editor" element={<CVEditorPage />} />
            </Route>
          </Route>

          {/* إعادة توجيه أي مسار غير معروف */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
