import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ServiceAdvisor from "./pages/ServiceAdvisor";
import DeploymentAdvisor from "./pages/DeploymentAdvisor";
import CostCalculator from "./pages/CostCalculator";
import ScalingSimulator from "./pages/ScalingSimulator";
import Architecture from "./pages/Architecture";
import About from "./pages/About";
import "./App.css";

function loadResults() {
  try {
    return JSON.parse(localStorage.getItem("cloudwise-results")) || {};
  } catch {
    return {};
  }
}

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [results, setResults] = useState(loadResults);

  useEffect(() => {
    localStorage.setItem("cloudwise-results", JSON.stringify(results));
  }, [results]);

  function saveResult(type, data) {
    setResults((current) => ({ ...current, [type]: data }));
  }

  const pages = {
    dashboard: <Dashboard results={results} />,
    service: <ServiceAdvisor onResult={saveResult} />,
    deployment: <DeploymentAdvisor onResult={saveResult} />,
    cost: <CostCalculator onResult={saveResult} />,
    scaling: <ScalingSimulator onResult={saveResult} />,
    architecture: <Architecture />,
    about: <About />,
  };

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">{pages[activePage]}</main>
    </div>
  );
}
