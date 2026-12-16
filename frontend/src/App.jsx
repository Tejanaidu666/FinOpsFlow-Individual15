import { useEffect, useState } from "react";
import { getHealth, getSummary, getProviders } from "./services/api";
import "./App.css";

function App() {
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
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#costs">Cloud Costs</a>
          <a href="#services">Services</a>
          <a href="#analytics">Analytics</a>
          <a href="#reports">Reports</a>
          <a href="#settings">Settings</a>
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
        </header>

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

  <div className="provider-grid">
    {providers.map((provider) => (
      <div className="provider-card" key={provider.ProviderName}>
        <h3>{provider.ProviderName}</h3>
        <h2>${Number(provider.total_cost).toFixed(2)}</h2>
        <p>Total billed cost</p>
      </div>
    ))}
  </div>
</section>

        <section className="welcome-panel">
          <h2>Welcome to FinOpsFlow!</h2>
          <p>
            Monitor cloud spending, understand costs,
            and identify opportunities to save money.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;