import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";

import Home from "./assets/pages/home";
import Shop from "./assets/pages/shop";
import Stockists from "./assets/pages/stockists";
import Wholesale from "./assets/pages/wholesale";
import Contact from "./assets/pages/contact";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/stockists" element={<Stockists />} />
        <Route path="/wholesale" element={<Wholesale />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
