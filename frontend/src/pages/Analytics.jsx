import "./Analytics.css";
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

import { getProviders, getServices } from "../services/api";

function Analytics() {
  const [providers, setProviders] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const [providerData, serviceData] = await Promise.all([
          getProviders(),
          getServices(),
        ]);

        setProviders(providerData);
        setServices(serviceData);
      } catch (err) {
        setError(err.message || "Unable to load analytics");
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, []);

 const totalCost = providers.reduce(
  (sum, item) => sum + Number(item.total_cost || 0),
  0
);

const providerContributions = providers.map((provider) => ({
  ...provider,
  percentage:
    totalCost > 0
      ? (Number(provider.total_cost || 0) / totalCost) * 100
      : 0,
}));


  const highestProvider = [...providers].sort(
    (a, b) => Number(b.total_cost) - Number(a.total_cost)
  )[0];

  const highestService = [...services].sort(
    (a, b) => Number(b.total_cost) - Number(a.total_cost)
  )[0];
const topFiveServices = [...services]
  .sort((a, b) => Number(b.total_cost) - Number(a.total_cost))
  .slice(0, 5);

const topTenServicesCost = services.reduce(
  (sum, service) => sum + Number(service.total_cost || 0),
  0
);
  if (loading) return <p>Loading analytics...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="analytics-page">
      <h1>Cloud Cost Analytics</h1>
      <p>Detailed analysis of cloud spending and services</p>

      <div className="analytics-summary">
        <div className="analytics-card">
          <h3>Total Cloud Spending</h3>
          <h2>${totalCost.toFixed(2)}</h2>
        </div>

        <div className="analytics-card">
          <h3>Top Cloud Provider</h3>
          <h2>{highestProvider?.ProviderName || "N/A"}</h2>
        </div>

        <div className="analytics-card">
          <h3>Top Cost Service</h3>
          <h2>{highestService?.ServiceName || "N/A"}</h2>
        </div>
      </div>

      <section className="analytics-chart">
        <h2>Provider Spending Analysis</h2>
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

<section className="analytics-chart">
  <h2>Cloud Provider Cost Contribution</h2>

  <div className="provider-contribution-list">
    {providerContributions.map((provider) => (
      <div
        className="provider-contribution-item"
        key={provider.ProviderName}
      >
        <div className="provider-contribution-heading">
          <strong>{provider.ProviderName}</strong>
          <span>
            ${Number(provider.total_cost).toFixed(2)}
            {" "}({provider.percentage.toFixed(2)}%)
          </span>
        </div>

        <div className="provider-contribution-track">
          <div
            className="provider-contribution-fill"
            style={{ width: `${Math.max(0, Math.min(100, provider.percentage))}%` }}
          />
        </div>
      </div>
    ))}
  </div>
</section>
<section className="analytics-chart">
  <h2>Top 5 Cloud Services Ranking</h2>

  <div className="service-ranking-table">
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Service Name</th>
          <th>Total Cost</th>
          <th>Contribution</th>
        </tr>
      </thead>

      <tbody>
        {topFiveServices.map((service, index) => {
          const cost = Number(service.total_cost || 0);
          const percentage =
            topTenServicesCost > 0
              ? (cost / topTenServicesCost) * 100
              : 0;

          return (
            <tr key={service.ServiceName}>
              <td>#{index + 1}</td>
              <td>{service.ServiceName}</td>
              <td>${cost.toFixed(2)}</td>
              <td>{percentage.toFixed(2)}%</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
</section>
      <section className="analytics-chart">
        <h2>Top 10 Services Spending Analysis</h2>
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
    </div>
  );
}

export default Analytics;
