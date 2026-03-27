import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shirts from "./pages/Shirts";
import Pants from "./pages/Pants";
import Combos from "./pages/Combos";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shirts" element={<Shirts />} />
        <Route path="/pants" element={<Pants />} />
        <Route path="/combos" element={<Combos />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
