
import { useEffect, useState } from "react";
import { getRecommendations } from "../services/api";
import "./CostOptimization.css";

function CostOptimization() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getRecommendations()
      .then((data) => setRecommendations(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const highPriority = recommendations.filter(
    (item) => item.Priority === "High"
  ).length;

  const mediumPriority = recommendations.filter(
    (item) => item.Priority === "Medium"
  ).length;

  if (loading) return <p>Loading recommendations...</p>;
  if (error) return <p className="optimization-error">{error}</p>;

  return (
    <div className="optimization-page">
      <header className="optimization-heading">
        <h1>Cost Optimization</h1>
        <p>Cloud spending insights and optimization recommendations</p>
      </header>

      <div className="optimization-summary">
        <div className="optimization-card">
          <p>Total Recommendations</p>
          <h2>{recommendations.length}</h2>
        </div>

        <div className="optimization-card">
          <p>High Priority</p>
          <h2 className="high-number">{highPriority}</h2>
        </div>

        <div className="optimization-card">
          <p>Medium Priority</p>
          <h2 className="medium-number">{mediumPriority}</h2>
        </div>
      </div>

      <section className="recommendation-section">
        <h2>Optimization Recommendations</h2>

        {recommendations.map((item, index) => (
          <article className="recommendation-card" key={index}>
            <div className="recommendation-top">
              <h3>{item.Area}</h3>
              <span className={`priority ${item.Priority.toLowerCase()}`}>
                {item.Priority} Priority
              </span>
            </div>

            <p><strong>Finding:</strong> {item.Finding}</p>
            <p>
              <strong>Recommended Action:</strong> {item.Recommendation}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default CostOptimization;
