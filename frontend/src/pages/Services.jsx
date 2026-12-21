
import { useEffect, useState } from "react";
import { getServices } from "../services/api";
import "./Services.css";

function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then((data) => setServices(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const totalCost = services.reduce(
    (total, service) => total + Number(service.total_cost || 0),
    0
  );

  return (
    <div className="services-page">
      <h2>Cloud Services Overview</h2>
      <p>Explore your highest-cost cloud services.</p>

      <div className="services-summary">
        <div className="service-card">
          <span>Services displayed</span>
          <h2>{services.length}</h2>
        </div>

        <div className="service-card">
          <span>Combined billed cost</span>
          <h2>${totalCost.toFixed(2)}</h2>
        </div>
      </div>

      {loading && <p>Loading services...</p>}
      {error && <p className="service-error">{error}</p>}

      {!loading && !error && (
        <div className="services-table-container">
          <h3>Top 10 Cloud Services by Billed Cost</h3>

          <table className="services-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Service Name</th>
                <th>Billed Cost</th>
              </tr>
            </thead>

            <tbody>
              {services.map((service, index) => (
                <tr key={service.ServiceName}>
                  <td>{index + 1}</td>
                  <td>{service.ServiceName}</td>
                  <td>${Number(service.total_cost).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Services;
