import { BrowserRouter, Routes, Route } from "react-router-dom";

import CreateDispute from "./pages/CreateDispute";

import DisputeList from "./pages/DisputeList";

import DisputeDetails from "./pages/DisputeDetails";

import Dashboard from "./pages/Dashboard";

import { Link } from "react-router-dom";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<DisputeList />} />

        <Route path="/create" element={<CreateDispute />} />

        <Route path="/dispute/:id" element={<DisputeDetails />} />

        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
