import pandas as pd

df = pd.read_csv("trainees3.csv", dtype={"CNIC": "string"})

empty_values = df.isna().sum()
empty_values_columns = df.isna().any(axis=0)
empty_values_rows = df.isna().any(axis=1)

invalid_marks = df[
    (df["Marks"] < 0) |
    (df["Marks"] > 100)
]
valid_marks = df[ df["Marks"].between(0, 100) ]

invalid_cnics  = df[
    ~df["CNIC"].str.fullmatch(r"\d{13}", na=False)
]

valid_cnics  = df[
    df["CNIC"].str.fullmatch(r"\d{13}", na=False)
]

invalid_names = df[
    (df["Name"].isna()) |
    (df["Name"].str.strip() == "")
]

duplicate_cnics = df[
    df.duplicated(subset=["CNIC"], keep=False)
]

new_df = df.copy()
new_df = new_df[ (new_df["Name"].notna()) & (new_df["Name"].str.strip() != "") (new_df["CNIC"].notna()) ][["Name", "CNIC"]]

new_invalid_df = df.copy()
new_invalid_df = new_invalid_df[ (new_invalid_df["Name"].isna()) | 
                                 (new_invalid_df["Name"].str.strip() == "") | 
                                 (new_invalid_df["CNIC"]).isna() | 
                                 (~new_invalid_df["CNIC"].str.fullmatch(r"\d{13}", na=False)) |
                                 (new_invalid_df["Marks"] < 0) |
                                 (new_invalid_df["Marks"] > 100) ]


print(new_df)
print(new_invalid_df)