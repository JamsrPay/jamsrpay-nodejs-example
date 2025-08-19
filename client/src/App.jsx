import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Transactions from "./pages/Transactions.jsx";

export default function App() {
  return (
    <BrowserRouter>
      {/* Simple Navigation */}
      <nav className="flex gap-4 p-4 bg-gray-100">
        <Link to="/" className="hover:underline">
          Pay
        </Link>
        <Link to="/transactions" className="hover:underline">
          Transactions
        </Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </BrowserRouter>
  );
}
