
import sqlite3
import pandas as pd

connection = sqlite3.connect("database/finopsflow.db")

# Provider analysis
provider = pd.read_sql_query("""
    SELECT
        ProviderName,
        ROUND(SUM(BilledCost), 2) AS TotalCost,
        ROUND(
            SUM(BilledCost) * 100.0 /
            (SELECT SUM(BilledCost) FROM cloud_costs),
            2
        ) AS CostPercentage
    FROM cloud_costs
    GROUP BY ProviderName
    ORDER BY TotalCost DESC
""", connection)

# Service category analysis
category = pd.read_sql_query("""
    SELECT
        ServiceCategory,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    WHERE ServiceCategory IS NOT NULL
    GROUP BY ServiceCategory
    ORDER BY TotalCost DESC
""", connection)

# Top 10 services
services = pd.read_sql_query("""
    SELECT
        ServiceName,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY ServiceName
    ORDER BY TotalCost DESC
    LIMIT 10
""", connection)

# Top 10 subaccounts
subaccounts = pd.read_sql_query("""
    SELECT
        SubAccountName,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY SubAccountName
    ORDER BY TotalCost DESC
    LIMIT 10
""", connection)

connection.close()

# Save results
provider.to_csv(
    "data/processed/business_provider_insights.csv",
    index=False
)

category.to_csv(
    "data/processed/business_category_insights.csv",
    index=False
)

services.to_csv(
    "data/processed/business_service_insights.csv",
    index=False
)

subaccounts.to_csv(
    "data/processed/business_subaccount_insights.csv",
    index=False
)

print("\n========== BUSINESS INSIGHTS ==========")

print("\nProvider Insights:")
print(provider.to_string(index=False))

print("\nService Category Insights:")
print(category.to_string(index=False))

print("\nTop Services:")
print(services.to_string(index=False))

print("\nTop Subaccounts:")
print(subaccounts.to_string(index=False))

print("\nBusiness insight CSV files saved successfully!")
