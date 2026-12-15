
import pandas as pd

services = pd.read_csv(
    "data/processed/business_service_insights.csv"
)

categories = pd.read_csv(
    "data/processed/business_category_insights.csv"
)

providers = pd.read_csv(
    "data/processed/business_provider_insights.csv"
)

print("\n========== FINOPSFLOW COST RECOMMENDATIONS ==========")

print("\n1. COMPUTE COST")
compute_cost = categories.loc[
    categories["ServiceCategory"] == "Compute",
    "TotalCost"
].sum()

print(f"Compute cost: ${compute_cost:.2f}")
print("Recommendation: Review compute resource usage,")
print("instance sizing and idle virtual machines.")

print("\n2. EC2 COST")
ec2_cost = services.loc[
    services["ServiceName"] == "Amazon Elastic Compute Cloud",
    "TotalCost"
].sum()

print(f"Amazon EC2 cost: ${ec2_cost:.2f}")
print("Recommendation: Investigate underutilized EC2 instances")
print("and evaluate suitable instance sizes.")

print("\n3. DATABASE COST")
database_cost = categories.loc[
    categories["ServiceCategory"] == "Databases",
    "TotalCost"
].sum()

print(f"Database cost: ${database_cost:.2f}")
print("Recommendation: Review database capacity and")
print("identify unused database resources.")

print("\n4. CLOUD PROVIDER CONCENTRATION")
top_provider = providers.iloc[0]

print("Highest-cost provider:", top_provider["ProviderName"])
print("Cost share:", str(top_provider["CostPercentage"]) + "%")
print("Recommendation: Monitor provider-level spending")
print("and review cost allocation.")

print("\n5. SUBACCOUNT COST")
subaccounts = pd.read_csv(
    "data/processed/business_subaccount_insights.csv"
)

top_account = subaccounts.iloc[0]

print("Highest-cost subaccount:", top_account["SubAccountName"])
print(f"Billed cost: ${top_account['TotalCost']:.2f}")
print("Recommendation: Investigate this account's")
print("service-level spending.")

print("\n========== ANALYSIS COMPLETED ==========")
