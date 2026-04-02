import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import { AuthContext } from './context/AuthContext';

import RideHistory from "./pages/RideHistory";

function App() {
    const { user } = useContext(AuthContext);

    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
                    <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
                    <Route path="/history" element={user ? <RideHistory /> : <Navigate to="/login" />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;