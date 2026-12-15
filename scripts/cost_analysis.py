
import pandas as pd

# Step 1: Load the original dataset
df = pd.read_csv("data/raw/finopsflow_raw.csv")

# Step 2: Total Cloud Cost Analysis
print("\n========== TOTAL CLOUD COST ==========")

total_billed_cost = df["BilledCost"].sum()
total_effective_cost = df["EffectiveCost"].sum()

print("Total Billed Cost:", round(total_billed_cost, 2))
print("Total Effective Cost:", round(total_effective_cost, 2))


# Step 3: Cost by Cloud Provider
print("\n========== COST BY PROVIDER ==========")

provider_cost = (
    df.groupby("ProviderName")["BilledCost"]
    .sum()
    .sort_values(ascending=False)
)

print(provider_cost)


# Step 4: Top 10 Services by Cost
print("\n========== TOP 10 SERVICES BY COST ==========")

service_cost = (
    df.groupby("ServiceName")["BilledCost"]
    .sum()
    .sort_values(ascending=False)
)

print(service_cost.head(10))


# Step 5: Cost by Region
print("\n========== COST BY REGION ==========")

region_cost = (
    df.groupby("RegionName")["BilledCost"]
    .sum()
    .sort_values(ascending=False)
)

print(region_cost.head(10))


# Step 6: Cost by Charge Category
print("\n========== COST BY CHARGE CATEGORY ==========")

charge_cost = (
    df.groupby("ChargeCategory")["BilledCost"]
    .sum()
    .sort_values(ascending=False)
)

print(charge_cost)


print("\n========== ANALYSIS COMPLETED ==========")
