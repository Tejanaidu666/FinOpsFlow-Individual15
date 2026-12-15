
import pandas as pd
import sqlite3

# Step 1: Load cleaned dataset
df = pd.read_csv("data/processed/finopsflow_cleaned.csv")

# Step 2: Connect to SQLite database
connection = sqlite3.connect("database/finopsflow.db")

# Step 3: Import dataset into SQLite
df.to_sql(
    "cloud_costs",
    connection,
    if_exists="replace",
    index=False
)

# Step 4: Verify imported records
cursor = connection.cursor()

cursor.execute("SELECT COUNT(*) FROM cloud_costs")

total_records = cursor.fetchone()[0]

print("\n========== SQLITE DATABASE ==========")
print("Database created successfully!")
print("Table name: cloud_costs")
print("Total records imported:", total_records)

# Step 5: Display sample records
cursor.execute("""
    SELECT ProviderName, ServiceName, BilledCost
    FROM cloud_costs
    LIMIT 5
""")

print("\n========== SAMPLE SQL RECORDS ==========")

for row in cursor.fetchall():
    print(row)

connection.close()

print("\nSQLITE DATA IMPORT COMPLETED!")
