import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

// Layout components
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ScrollProgress } from "./components/layout/ScrollProgress";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { LoadingScreen } from "./components/layout/LoadingScreen";

// Page components
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Countries } from "./pages/Countries";
import { Services } from "./pages/Services";
import { Jobs } from "./pages/Jobs";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        {/* Core Premium Micro-behaviors */}
        <ScrollProgress />
        <ScrollToTop />
        <LoadingScreen />

        <div className="flex flex-col min-h-screen bg-white selection:bg-secondary selection:text-primary overflow-x-hidden">
          {/* Global Header */}
          <Header />

          {/* Main Content Sections */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/countries" element={<Countries />} />
              <Route path="/services" element={<Services />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
