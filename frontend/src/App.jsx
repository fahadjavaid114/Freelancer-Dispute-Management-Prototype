import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import CreateDispute from "./pages/CreateDispute";
import DisputeList from "./pages/DisputeList";
import DisputeDetails from "./pages/DisputeDetails";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header><div className="brand">Freelancer Disputes <small>Prototype</small></div>
        <nav aria-label="Main navigation">
          <NavLink end to="/">Cases</NavLink>
          <NavLink to="/create">New case</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/admin">Demo admin</NavLink>
        </nav>
      </header>
      <main>
        <aside className="notice">Demo only · Fictional records · Changes disappear on reload. Do not enter real personal or financial information.</aside>
        <Routes>
          <Route path="/" element={<DisputeList />} />
          <Route path="/create" element={<CreateDispute />} />
          <Route path="/dispute/:id" element={<DisputeDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<p>Page not found. <NavLink to="/">Return to cases</NavLink></p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
export default App;
