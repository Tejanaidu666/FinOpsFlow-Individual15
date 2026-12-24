import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} 
from "recharts";
import { useEffect, useState } from "react";
import {
  getHealth,
  getSummary,
  getProviders,
  getServices
} from "./services/api";
import "./App.css";
import CloudCosts from "./pages/CloudCosts.jsx";
import CostOptimization from "./pages/CostOptimization.jsx";
import Analytics from "./pages/Analytics.jsx";
import Services from "./pages/Services.jsx";
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
const [services, setServices] = useState([]);
const [serviceError, setServiceError] = useState(""); 
  const [providers, setProviders] = useState([]);
  const [providerError, setProviderError] = useState("");
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState("");
  const [backendMessage, setBackendMessage] = useState("Connecting...");

  useEffect(() => {
  getHealth()
    .then((data) => setBackendMessage(data.status))
    .catch(() => setBackendMessage("Connection failed"));

  getSummary()
    .then((data) => setSummary(data))
    .catch((error) => setSummaryError(error.message));

  getProviders()
    .then((data) => setProviders(data))
    .catch((error) => setProviderError(error.message));
getServices()
  .then((data) => setServices(data))
  .catch((error) => setServiceError(error.message));
 
}, []);
  const summaryCards = [
    {
      title: "Total Cloud Cost",
      value: summary
        ? `$${Number(summary.total_billed_cost).toFixed(2)}`
        : "Loading...",
      change: "Total billed cost",
    },
    {
      title: "Effective Cloud Cost",
      value: summary
        ? `$${Number(summary.total_effective_cost).toFixed(2)}`
        : "Loading...",
      change: "Effective cost",
    },
    {
      title: "Total Records",
      value: summary
        ? summary.total_records.toLocaleString()
        : "Loading...",
      change: "Dataset records",
    },
    {
      title: "Cloud Providers",
      value: summary ? summary.providers.length : "Loading...",
      change: "AWS, Microsoft, Oracle",
    },
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <h2>FinOpsFlow</h2>
          <p>Cloud Intelligence</p>
        </div>

        <nav className="navigation">
  <a href="#dashboard" onClick={() => setActivePage("dashboard")}>Dashboard</a>
  <a href="#costs" onClick={() => setActivePage("costs")}>Cloud Costs</a>
  <a
  href="#optimization"
  onClick={() => setActivePage("optimization")}
>
  Cost Optimization
</a>
  <a href="#services" onClick={() => setActivePage("services")}>Services</a>
  <a href="#analytics" onClick={() => setActivePage("analytics")}>Analytics</a>
  <a href="#reports" onClick={() => setActivePage("reports")}>Reports</a>
  <a href="#settings" onClick={() => setActivePage("settings")}>Settings</a>
</nav>

        <div className="backend-status">
          <span className="status-dot"></span>
          Backend: {backendMessage}
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Cloud Cost Intelligence & Unit Economics Engine</p>
          </div>

          <span className="user-label">Admin</span>
        </header>        {activePage === "dashboard" ? (
          <>
        <section className="summary-grid">
          {summaryCards.map((card) => (
            <div className="summary-card" key={card.title}>
              <p>{card.title}</p>
              <h2>{card.value}</h2>
              <span>{card.change}</span>
            </div>
                      ))}
               </section>
        <section className="provider-section">
          <h2>Cloud Provider Cost Analysis</h2>

          {providerError && <p>{providerError}</p>}

          {providers.length > 0 ? (
            <div className="provider-chart">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart
                  data={providers}
                  layout="vertical"
                  margin={{ top: 10, right: 30, left: 30, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis
                    type="category"
                    dataKey="ProviderName"
                    width={100}
                  />
                  <Tooltip
                    formatter={(value) => `$${Number(value).toFixed(2)}`}
                  />
                  <Bar
                    dataKey="total_cost"
                    fill="#2563eb"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p>Loading provider data...</p>
          )}
        </section>

        <section className="provider-section">
          <h2>Top 10 Cloud Services Cost Analysis</h2>

          {serviceError && <p>{serviceError}</p>}

          {services.length > 0 ? (
            <div className="provider-chart">
              <ResponsiveContainer width="100%" height={450}>
                <BarChart
                  data={services}
                  layout="vertical"
                  margin={{ top: 10, right: 30, left: 160, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis
                    type="category"
                    dataKey="ServiceName"
                    width={180}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip
                    formatter={(value) => `$${Number(value).toFixed(2)}`}
                  />
                  <Bar
                    dataKey="total_cost"
                    fill="#16a34a"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p>Loading services data...</p>
          )}
        </section>
        <section className="welcome-panel">
          <h2>Welcome to FinOpsFlow!</h2>
          <p>
            Monitor cloud spending, understand costs,
            and identify opportunities to save money.
          </p>
        </section>
                  </>
        ) : activePage === "costs" ? (
  <CloudCosts />
) : activePage === "optimization" ? (
  <CostOptimization />
) : activePage === "analytics" ? (
  <Analytics />
) : activePage === "services" ? (
  <Services />
) : activePage === "reports" ? (
  <Reports />
) : activePage === "settings" ? (
  <Settings />
) : (
          <section className="welcome-panel">
            <h2>{activePage.charAt(0).toUpperCase() + activePage.slice(1)}</h2>
            <p>This module is coming soon.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;

