import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./home";
import Login from "./login";
import Register from "./register";
import Dashboard from "./dashboard";
import Accounts from "./accounts";
import Transactions from "./transactions";
import Bills from "./bills";
import Expenses from "./expenses";
import Goals from "./goals";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/accounts" element={<Accounts />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/bills" element={<Bills />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/goals" element={<Goals />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
