import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Transactions from "./pages/Transactions.jsx";
import { IconButton } from "@jamsr-ui/react";

export default function App() {
  return (
    <BrowserRouter>
      {/* Simple Navigation */}
      <nav className="p-4 bg-gray-100">
        <div className="container mx-auto flex gap-4 items-center justify-between">
          <div className="flex gap-4 ">
            <Link to="/" className="hover:underline">
              Pay
            </Link>
            <Link to="/transactions" className="hover:underline">
              Transactions
            </Link>
          </div>
          <IconButton
            as={Link}
            to="https://github.com/JamsrPay/jamsrpay-nodejs-example"
            target="_blank"
          >
            <img src="/github.svg" className="size-5" />
          </IconButton>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </BrowserRouter>
  );
}
