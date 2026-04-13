import React, { useState, useEffect } from "react";
import { PortfolioProvider } from "./context/PortfolioContext";
import Portfolio from "./pages/Portfolio";
import AdminPanel from "./pages/AdminPanel";

export default function App() {
  const [view, setView] = useState("portfolio"); // 'portfolio' | 'admin'

  useEffect(() => {
    // Check if the URL path contains /admin
    if (window.location.pathname.includes("/admin")) {
      setView("admin");
    } else {
      setView("portfolio");
    }
  }, []);

  return (
    <PortfolioProvider>
      <div className="app-root">
        {view === "portfolio" ? <Portfolio /> : <AdminPanel />}
      </div>
    </PortfolioProvider>
  );
}
