from pathlib import Path
import pandas as pd


folder = Path("district_data")

if not folder.is_dir():
    print("Folder does not exist or is not a directory")

else:
    csv_files = folder.glob("*.csv")

    dfs = []

    for file in csv_files:
        try:
            if file.stat().st_size == 0:
                continue
            df = pd.read_csv(file)
            df["district"] = file.stem
            dfs.append(df)

        except (FileNotFoundError, PermissionError, pd.errors.EmptyDataError, pd.errors.ParserError) as error:

            print(f"Could not read file {file}: {error}")
            
        if not dfs:
            print("No readable csv files found")
        else:
            combined_df = pd.concat(dfs, ignore_index=True)
            print(combined_df)

