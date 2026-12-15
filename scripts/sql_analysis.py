
import sqlite3

# Connect to SQLite database
connection = sqlite3.connect("database/finopsflow.db")

cursor = connection.cursor()


# 1. Total cloud cost
print("\n========== TOTAL CLOUD COST ==========")

cursor.execute("""
    SELECT
        ROUND(SUM(BilledCost), 2),
        ROUND(SUM(EffectiveCost), 2)
    FROM cloud_costs
""")

print("Billed Cost, Effective Cost:", cursor.fetchone())


# 2. Cost by provider
print("\n========== COST BY PROVIDER ==========")

cursor.execute("""
    SELECT
        ProviderName,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY ProviderName
    ORDER BY TotalCost DESC
""")

for row in cursor.fetchall():
    print(row)


# 3. Top 10 expensive services
print("\n========== TOP 10 SERVICES ==========")

cursor.execute("""
    SELECT
        ServiceName,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY ServiceName
    ORDER BY TotalCost DESC
    LIMIT 10
""")

for row in cursor.fetchall():
    print(row)


# 4. Cost by region
print("\n========== COST BY REGION ==========")

cursor.execute("""
    SELECT
        RegionName,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    WHERE RegionName IS NOT NULL
    GROUP BY RegionName
    ORDER BY TotalCost DESC
    LIMIT 10
""")

for row in cursor.fetchall():
    print(row)


# 5. Cost by charge category
print("\n========== CHARGE CATEGORY ==========")

cursor.execute("""
    SELECT
        ChargeCategory,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY ChargeCategory
    ORDER BY TotalCost DESC
""")

for row in cursor.fetchall():
    print(row)


# 6. Monthly cost
print("\n========== MONTHLY COST ==========")

cursor.execute("""
    SELECT
        SUBSTR(ChargePeriodStart, 1, 7) AS Month,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY Month
    ORDER BY Month
""")

for row in cursor.fetchall():
    print(row)


connection.close()

print("\n========== SQL ANALYSIS COMPLETED ==========")
