
import pandas as pd

recommendations = [
    {
        "Area": "Compute",
        "Finding": "Total billed cost is $109.10",
        "Recommendation": "Review compute usage and instance sizing",
        "Priority": "High"
    },
    {
        "Area": "Amazon EC2",
        "Finding": "Total billed cost is $88.28",
        "Recommendation": "Investigate underutilized EC2 instances",
        "Priority": "High"
    },
    {
        "Area": "Databases",
        "Finding": "Total billed cost is $33.09",
        "Recommendation": "Review database capacity and usage",
        "Priority": "Medium"
    },
    {
        "Area": "AWS",
        "Finding": "Provider cost share is 74.07%",
        "Recommendation": "Monitor provider-level spending",
        "Priority": "High"
    },
    {
        "Area": "Atlas Orion",
        "Finding": "Subaccount billed cost is $69.05",
        "Recommendation": "Investigate service-level spending",
        "Priority": "High"
    }
]

df = pd.DataFrame(recommendations)

output_path = "data/processed/cost_recommendations.csv"
df.to_csv(output_path, index=False)

print("\nCost recommendation report created!")
print(df.to_string(index=False))
print("\nSaved to:", output_path)
