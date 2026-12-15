
import pandas as pd

# Load original dataset without automatic date conversion
df = pd.read_csv(
    "data/raw/finopsflow_raw.csv",
    dtype=str
)

date_columns = [
    "BillingPeriodStart",
    "BillingPeriodEnd",
    "ChargePeriodStart",
    "ChargePeriodEnd"
]

for column in date_columns:

    print("\n==========", column, "==========")

    print("\nFirst 20 original date values:")
    print(df[column].dropna().head(20).to_string(index=False))

    print("\nUnique date examples:")
    print(df[column].dropna().unique()[:30])

    print("\nMissing values:")
    print(df[column].isna().sum())

    print("\nValue lengths:")
    print(df[column].dropna().str.len().value_counts())


print("\n========== DATE INSPECTION COMPLETED ==========")
