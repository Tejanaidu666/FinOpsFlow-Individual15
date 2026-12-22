
import { useEffect, useState } from "react";
import {
  getSummary,
  getProviders,
  getServices,
  getRecommendations
} from "../services/api";
import "./Reports.css";

function Reports() {
  const [summary, setSummary] = useState(null);
  const [providers, setProviders] = useState([]);
  const [services, setServices] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReports() {
      try {
        const [summaryData, providerData, serviceData, recommendationData] =
          await Promise.all([
            getSummary(),
            getProviders(),
            getServices(),
            getRecommendations()
          ]);

        setSummary(summaryData);
        setProviders(providerData);
        setServices(serviceData);
        setRecommendations(recommendationData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, []);

  const downloadCSV = () => {
    const rows = [
      ["Report Type", "Name", "Billed Cost"],
      ...providers.map((item) => [
        "Provider",
        item.ProviderName,
        item.total_cost
      ]),
      ...services.map((item) => [
        "Service",
        item.ServiceName,
        item.total_cost
      ])
    ];

    const csvContent = rows
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "finopsflow_cost_report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return <div className="reports-page">Loading reports...</div>;

  if (error) {
    return <div className="reports-page report-error">{error}</div>;
  }

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h2>Cloud Cost Reports</h2>
          <p>Cloud spending and optimization overview</p>
        </div>

        <button onClick={downloadCSV} className="download-report-btn">
          Download CSV
        </button>
      </div>

      <div className="report-summary-grid">
        <div className="report-card">
          <span>Total Billed Cost</span>
          <h2>${Number(summary.total_billed_cost).toFixed(2)}</h2>
        </div>

        <div className="report-card">
          <span>Effective Cost</span>
          <h2>${Number(summary.total_effective_cost).toFixed(2)}</h2>
        </div>

        <div className="report-card">
          <span>Total Records</span>
          <h2>{Number(summary.total_records).toLocaleString()}</h2>
        </div>

        <div className="report-card">
          <span>Recommendations</span>
          <h2>{recommendations.length}</h2>
        </div>
      </div>

      <section className="report-section">
        <h3>Provider-wise Cost Report</h3>
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Billed Cost</th>
            </tr>
          </thead>
          <tbody>
            {providers.map((item) => (
              <tr key={item.ProviderName}>
                <td>{item.ProviderName}</td>
                <td>${Number(item.total_cost).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="report-section">
        <h3>Top 10 Services Report</h3>
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Billed Cost</th>
            </tr>
          </thead>
          <tbody>
            {services.map((item) => (
              <tr key={item.ServiceName}>
                <td>{item.ServiceName}</td>
                <td>${Number(item.total_cost).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="report-section">
        <h3>Cost Optimization Recommendations</h3>
        {recommendations.map((item, index) => (
          <div className="recommendation-row" key={index}>
            <strong>{item.Area}</strong>
            <p>{item.Finding}</p>
            <p>{item.Recommendation}</p>
            <span>Priority: {item.Priority}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Reports;