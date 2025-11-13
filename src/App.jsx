import "./App.css";
import Header from "../src/Components/Header";
import Home from "../src/Components/Home";
import { BrowserRouter, Route, Routes } from "react-router";
import ImageCrop from "./pages/ImageCrop";
import Upscaler from "./pages/Upscaler";
import Footer from "./Components/Footer";
import PdfCompressor from "./pages/PdfCompressor";
import ImageBackground from "./pages/ImageBackground";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />

        {/* MAIN CONTENT */}
        <div className="flex-1 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/image_crop" element={<ImageCrop />} />
            <Route path="/image_upscaler" element={<Upscaler />} />
            <Route path="/pdf_compressor" element={<PdfCompressor />} />
            <Route path="/image_background" element={<ImageBackground />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
