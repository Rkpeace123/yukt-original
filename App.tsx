
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Vessels } from './pages/Vessels';
import { Ports } from './pages/Ports';
import { Plants } from './pages/Plants';
import { Predictions } from './pages/Predictions';
import { Optimization } from './pages/Optimization';
import { DigitalTwin } from './pages/DigitalTwin';
import { DataInput } from './pages/DataInput';
import { SettingsPage } from './pages/Settings';
import { Login } from './pages/Login';
import { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (demoUser: User) => {
    setUser(demoUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/app" />} />

          {/* Protected Routes */}
          <Route
            path="/app/*"
            element={
              user ? (
                <Layout user={user} onLogout={handleLogout}>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/vessels" element={<Vessels />} />
                    <Route path="/ports" element={<Ports />} />
                    <Route path="/plants" element={<Plants />} />
                    <Route path="/predictions" element={<Predictions />} />
                    <Route path="/optimization" element={<Optimization />} />
                    <Route path="/digital-twin" element={<DigitalTwin />} />
                    <Route path="/data-input" element={<DataInput />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="*" element={<Navigate to="/app" />} />
                  </Routes>
                </Layout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </HashRouter>
    </DataProvider>
  );
}

export default App;
