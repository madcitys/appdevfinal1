import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reset from "./pages/Reset";
import CustomerInfoForm from "./pages/CustomerInfoForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* AUTH PAGES */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/reset" element={<Reset />} />
      <Route path="/order" element={<CustomerInfoForm />} />
    </Routes>
  );
}

export default App;
