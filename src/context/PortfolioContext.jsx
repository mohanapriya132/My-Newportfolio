import React, { createContext, useContext, useState, useEffect } from "react";
import { defaultData } from "../defaultData";

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolioData");
      return saved ? JSON.parse(saved) : defaultData;
    } catch {
      return defaultData;
    }
  });

  useEffect(() => {
    localStorage.setItem("portfolioData", JSON.stringify(data));
    // Apply CSS variables dynamically
    const root = document.documentElement;
    root.style.setProperty("--accent", data.colors.accent);
    root.style.setProperty("--nav-from", data.colors.navGradientFrom);
    root.style.setProperty("--nav-to", data.colors.navGradientTo);
    root.style.setProperty("--bg", data.colors.background);
    root.style.setProperty("--text", data.colors.text);
    root.style.setProperty("--card-bg", data.colors.cardBg);
    root.style.setProperty("--card-border", data.colors.cardBorder);
  }, [data]);

  const updateData = (newData) => setData(newData);

  const resetData = () => {
    setData(defaultData);
    localStorage.removeItem("portfolioData");
  };

  return (
    <PortfolioContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
