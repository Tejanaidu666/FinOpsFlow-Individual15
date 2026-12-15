
import pandas as pd

# Load cleaned dataset
df = pd.read_csv("data/processed/finopsflow_cleaned.csv")

print("\n========== CLEANED DATASET VERIFICATION ==========")

# Dataset size
print("\nDataset Shape:", df.shape)

# First 5 records
print("\nFirst 5 Records:")
print(df.head())

# Data types
print("\nData Types:")
print(df.dtypes)

# Missing values
print("\nMissing Values:")
print(df.isnull().sum())

# Duplicate records
print("\nDuplicate Records:", df.duplicated().sum())

# Total cloud cost
print("\nTotal Billed Cost:", round(df["BilledCost"].sum(), 2))

print("\n========== VERIFICATION COMPLETED ==========")
