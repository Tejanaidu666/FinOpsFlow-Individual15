
import pandas as pd

# Step 1: Load original dataset
df = pd.read_csv("data/raw/finopsflow_raw.csv")

print("\n========== ORIGINAL DATASET ==========")
print("Original shape:", df.shape)

# Step 2: Remove duplicate records
df = df.drop_duplicates()

# Step 3: Remove completely empty columns
empty_columns = df.columns[df.isnull().all()].tolist()

print("\nEmpty columns removed:", empty_columns)

df = df.drop(columns=empty_columns)

# Step 4: Convert dates using the exact format
date_columns = [
    "BillingPeriodStart",
    "BillingPeriodEnd",
    "ChargePeriodStart",
    "ChargePeriodEnd"
]

date_format = "%d-%m-%Y %H:%M"

print("\n========== DATE CONVERSION ==========")

for column in date_columns:
    df[column] = pd.to_datetime(
        df[column],
        format=date_format,
        errors="coerce"
    )

    print(
        column,
        "- Invalid dates:",
        df[column].isnull().sum()
    )

# Step 5: Check important cost columns
print("\n========== COST DATA CHECK ==========")

for column in ["BilledCost", "EffectiveCost", "ListCost"]:
    print(column, "- Missing:", df[column].isnull().sum())

# Step 6: Save cleaned dataset
output_path = "data/processed/finopsflow_cleaned.csv"

df.to_csv(output_path, index=False)

print("\n========== CLEANING COMPLETED ==========")
print("Final dataset shape:", df.shape)
print("Saved to:", output_path)
