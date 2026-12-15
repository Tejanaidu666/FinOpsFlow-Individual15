
import pandas as pd

# Step 1: Load cleaned dataset
df = pd.read_csv("data/processed/finopsflow_cleaned.csv")

# Convert charge period dates
df["ChargePeriodStart"] = pd.to_datetime(
    df["ChargePeriodStart"],
    dayfirst=True,
    errors="coerce"
)

print("\n========== DATASET OVERVIEW ==========")

print("Total Records:", len(df))
print("Total Columns:", len(df.columns))
print("Cloud Providers:", df["ProviderName"].nunique())
print("Cloud Services:", df["ServiceName"].nunique())
print("Regions:", df["RegionName"].nunique())


# Step 2: Cost by provider
print("\n========== PROVIDER ANALYSIS ==========")

provider_analysis = (
    df.groupby("ProviderName")
    .agg(
        Total_Billed_Cost=("BilledCost", "sum"),
        Total_Effective_Cost=("EffectiveCost", "sum"),
        Record_Count=("Id", "count")
    )
    .sort_values("Total_Billed_Cost", ascending=False)
)

print(provider_analysis.round(2))

# Save provider analysis
provider_analysis.to_csv(
    "data/processed/eda_provider_analysis.csv"
)


# Step 3: Top 10 expensive services
print("\n========== TOP 10 SERVICES ==========")

service_analysis = (
    df.groupby("ServiceName")
    .agg(
        Total_Billed_Cost=("BilledCost", "sum"),
        Record_Count=("Id", "count")
    )
    .sort_values("Total_Billed_Cost", ascending=False)
    .head(10)
)

print(service_analysis.round(2))

service_analysis.to_csv(
    "data/processed/eda_service_analysis.csv"
)


# Step 4: Cost by region
print("\n========== REGION ANALYSIS ==========")

region_analysis = (
    df.groupby("RegionName")
    ["BilledCost"]
    .sum()
    .sort_values(ascending=False)
    .head(10)
)

print(region_analysis.round(2))

region_analysis.to_csv(
    "data/processed/eda_region_analysis.csv"
)


# Step 5: Cost by charge category
print("\n========== CHARGE CATEGORY ANALYSIS ==========")

charge_analysis = (
    df.groupby("ChargeCategory")
    ["BilledCost"]
    .sum()
    .sort_values(ascending=False)
)

print(charge_analysis.round(2))


# Step 6: Monthly cost analysis
print("\n========== MONTHLY COST ANALYSIS ==========")

df["Month"] = df["ChargePeriodStart"].dt.to_period("M").astype(str)

monthly_analysis = (
    df.groupby("Month")["BilledCost"]
    .sum()
    .sort_index()
)

print(monthly_analysis.round(2))

monthly_analysis.to_csv(
    "data/processed/eda_monthly_analysis.csv"
)


# Step 7: Billing currency analysis
print("\n========== BILLING CURRENCY ANALYSIS ==========")

currency_analysis = (
    df.groupby("BillingCurrency")["BilledCost"]
    .sum()
)

print(currency_analysis.round(2))


print("\n========== EDA COMPLETED ==========")
