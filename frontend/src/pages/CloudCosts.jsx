
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getProviders, getServices } from "../../src/services/api";
import "./CloudCosts.css";

function CloudCosts() {
  const [providers, setProviders] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCosts() {
      try {
        const [providerData, serviceData] = await Promise.all([
          getProviders(),
          getServices(),
        ]);

        setProviders(providerData);
        setServices(serviceData);
      } catch (err) {
        setError(err.message || "Unable to load cloud costs");
      } finally {
        setLoading(false);
      }
    }

    loadCosts();
  }, []);

  const totalCost = providers.reduce(
    (sum, item) => sum + Number(item.total_cost || 0),
    0
  );

  if (loading) return <p>Loading cloud costs...</p>;
  if (error) return <p className="cost-error">{error}</p>;

  return (
    <div className="cloud-costs-page">
      <div className="costs-heading">
        <h1>Cloud Costs</h1>
        <p>Provider-wise and service-wise cloud spending analysis</p>
      </div>

      <div className="cost-total-card">
        <p>Total Billed Cloud Cost</p>
        <h2>${totalCost.toFixed(2)}</h2>
        <span>Based on available dataset records</span>
      </div>

      <section className="cost-chart-section">
        <h2>Provider-wise Cost Breakdown</h2>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={providers}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="ProviderName" />
            <YAxis />
            <Tooltip
              formatter={(value) => `$${Number(value).toFixed(2)}`}
            />
            <Bar dataKey="total_cost" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className="cost-chart-section">
        <h2>Service-wise Cost Breakdown</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={services} layout="vertical">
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
            <Bar dataKey="total_cost" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className="cost-chart-section">
        <h2>Cloud Provider Details</h2>
        <div className="cost-table-wrapper">
          <table className="cost-table">
            <thead>
              <tr>
                <th>Provider</th>
                <th>Total Cost</th>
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
        </div>
      </section>
    </div>
  );
}

export default CloudCosts;
