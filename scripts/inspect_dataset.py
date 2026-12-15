
import pandas as pd

file_path = "data/raw/finopsflow_raw.csv"

df = pd.read_csv(file_path)

print("\n========== DATASET SHAPE ==========")
print("Rows and columns:", df.shape)

print("\n========== COLUMN NAMES ==========")
print(df.columns.tolist())

print("\n========== FIRST 5 RECORDS ==========")
print(df.head().to_string(index=False))

print("\n========== DATA TYPES ==========")
print(df.dtypes)

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

print("\n========== DUPLICATE RECORDS ==========")
print(df.duplicated().sum())
