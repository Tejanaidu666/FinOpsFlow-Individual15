
import sqlite3

connection = sqlite3.connect("database/finopsflow.db")
cursor = connection.cursor()


# 1. Provider spending percentage
print("\n========== PROVIDER SPENDING PERCENTAGE ==========")

cursor.execute("""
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
""")

for row in cursor.fetchall():
    print(row)


# 2. Top 10 expensive services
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


# 3. Cost by service category
print("\n========== SERVICE CATEGORY COST ==========")

cursor.execute("""
    SELECT
        ServiceCategory,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    WHERE ServiceCategory IS NOT NULL
    GROUP BY ServiceCategory
    ORDER BY TotalCost DESC
""")

for row in cursor.fetchall():
    print(row)


# 4. Highest-cost subaccounts
print("\n========== TOP 10 SUBACCOUNTS ==========")

cursor.execute("""
    SELECT
        SubAccountName,
        ROUND(SUM(BilledCost), 2) AS TotalCost
    FROM cloud_costs
    GROUP BY SubAccountName
    ORDER BY TotalCost DESC
    LIMIT 10
""")

for row in cursor.fetchall():
    print(row)


# 5. Credit impact
print("\n========== CREDIT ANALYSIS ==========")

cursor.execute("""
    SELECT
        ROUND(SUM(
            CASE WHEN ChargeCategory = 'Usage'
            THEN BilledCost ELSE 0 END
        ), 2) AS UsageCost,

        ROUND(SUM(
            CASE WHEN ChargeCategory = 'Credit'
            THEN BilledCost ELSE 0 END
        ), 2) AS CreditAmount,

        ROUND(SUM(BilledCost), 2) AS NetBilledCost
    FROM cloud_costs
""")

print(cursor.fetchone())


# 6. Usage cost versus effective cost
print("\n========== COST COMPARISON ==========")

cursor.execute("""
    SELECT
        ROUND(SUM(BilledCost), 2),
        ROUND(SUM(EffectiveCost), 2),
        ROUND(SUM(BilledCost) - SUM(EffectiveCost), 2)
    FROM cloud_costs
""")

print("Billed Cost, Effective Cost, Difference:")
print(cursor.fetchone())


connection.close()

print("\n========== ADVANCED SQL ANALYSIS COMPLETED ==========")
