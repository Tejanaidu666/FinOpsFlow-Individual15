
import pandas as pd

# Load cleaned dataset
df = pd.read_csv("data/processed/finopsflow_cleaned.csv")

# Parse dates saved in the cleaned CSV
df["ChargePeriodStart"] = pd.to_datetime(
    df["ChargePeriodStart"],
    errors="coerce"
)

# Extract month
df["Month"] = df["ChargePeriodStart"].dt.to_period("M")

# Calculate overall total
total_cost = df["BilledCost"].sum()

# Calculate monthly totals
monthly_cost = df.groupby("Month")["BilledCost"].sum()

monthly_total = monthly_cost.sum()

print("\n========== MONTHLY TOTAL VERIFICATION ==========")

print("Overall Billed Cost:", round(total_cost, 2))
print("Monthly Grouped Total:", round(monthly_total, 2))
print("Difference:", round(total_cost - monthly_total, 2))

print("\n========== MONTHLY COST ==========")
print(monthly_cost.round(2))

print("\n========== DATE CHECK ==========")
print("Missing dates:", df["ChargePeriodStart"].isnull().sum())

print("\n========== VERIFICATION COMPLETED ==========")
