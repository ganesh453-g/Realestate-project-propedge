import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Home";
import Signup from "./signup";
import Login from "./login";
import Properties from "./pages/Properties";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/properties" element={<Properties />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
