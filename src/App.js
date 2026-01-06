import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Components/Login';
import MainLayout from './Components/MainLayout';
import Dashboard from './Pages/Dashboard';
import UserManagement from './Pages/UserManagement';
import MyApps from './Pages/MyApps';
import CustomizableForms from './Pages/FormBuilder';
import Reports from './Pages/Reports';
import FillForms from './Pages/FillForms';
import CustomDashboard from './Pages/Formsdashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          
          {/* Protected routes with sidebar */}
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="/my-apps" element={<MyApps />} />
            <Route path="/customizable-forms" element={<CustomizableForms />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/fill-forms" element={<FillForms />} />
            <Route path="/customizable-forms-dashboard" element={<CustomDashboard />} />
            {/* Add more routes here */}
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;