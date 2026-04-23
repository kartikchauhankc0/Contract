import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateContract from "./pages/CreateContract";
import EditContract from "./pages/EditContract";
import ContractDetail from "./pages/ContractDetail";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/create" element={
          <ProtectedRoute>
            <RoleRoute role="Admin">
              <CreateContract />
            </RoleRoute>
          </ProtectedRoute>
        } />

        <Route path="/edit/:id" element={
          <ProtectedRoute>
            <RoleRoute role="Admin">
              <EditContract />
            </RoleRoute>
          </ProtectedRoute>
        } />

        <Route path="/contract/:id" element={
          <ProtectedRoute>
            <ContractDetail />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>

    
  );
}

export default App;