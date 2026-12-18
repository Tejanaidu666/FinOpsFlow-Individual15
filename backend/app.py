
from flask import Flask, jsonify
from flask_cors import CORS
import sqlite3
import csv
from pathlib import Path

app = Flask(__name__)
CORS(app)

BASE_DIR = Path(__file__).resolve().parent.parent
DATABASE = BASE_DIR / "database" / "finopsflow.db"
RECOMMENDATIONS_FILE = (
    BASE_DIR / "data" / "processed" / "cost_recommendations.csv"
)


def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to FinOpsFlow API!",
        "status": "Backend is running successfully"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "project": "FinOpsFlow",
        "status": "healthy"
    })


@app.route("/api/summary")
def summary():
    connection = get_db_connection()

    total = connection.execute("""
        SELECT
            ROUND(SUM(BilledCost), 2) AS total_cost,
            ROUND(SUM(EffectiveCost), 2) AS effective_cost,
            COUNT(*) AS total_records
        FROM cloud_costs
    """).fetchone()

    providers = connection.execute("""
        SELECT
            ProviderName,
            ROUND(SUM(BilledCost), 2) AS total_cost
        FROM cloud_costs
        GROUP BY ProviderName
        ORDER BY total_cost DESC
    """).fetchall()

    connection.close()

    return jsonify({
        "total_billed_cost": total["total_cost"],
        "total_effective_cost": total["effective_cost"],
        "total_records": total["total_records"],
        "providers": [dict(row) for row in providers]
    })


@app.route("/api/providers")
def provider_costs():
    connection = get_db_connection()

    providers = connection.execute("""
        SELECT
            ProviderName,
            ROUND(SUM(BilledCost), 2) AS total_cost
        FROM cloud_costs
        GROUP BY ProviderName
        ORDER BY total_cost DESC
    """).fetchall()

    connection.close()

    return jsonify({
        "providers": [dict(row) for row in providers]
    })


@app.route("/api/services")
def service_costs():
    connection = get_db_connection()

    services = connection.execute("""
        SELECT
            ServiceName,
            ROUND(SUM(BilledCost), 2) AS total_cost
        FROM cloud_costs
        WHERE ServiceName IS NOT NULL
          AND ServiceName != ''
        GROUP BY ServiceName
        ORDER BY total_cost DESC
        LIMIT 10
    """).fetchall()

    connection.close()

    return jsonify({
        "services": [dict(row) for row in services]
    })


@app.route("/api/recommendations")
def cost_recommendations():
    if not RECOMMENDATIONS_FILE.exists():
        return jsonify({
            "error": "Recommendations file not found"
        }), 404

    with open(
        RECOMMENDATIONS_FILE,
        mode="r",
        encoding="utf-8-sig",
        newline=""
    ) as file:
        recommendations = list(csv.DictReader(file))

    return jsonify({
        "total_recommendations": len(recommendations),
        "recommendations": recommendations
    })


if __name__ == "__main__":
    print("Database path:", DATABASE)
    print("Database exists:", DATABASE.exists())
    print(app.url_map)
    app.run(debug=True, port=5000)
