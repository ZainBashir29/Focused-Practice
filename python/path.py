from pathlib import Path

folder = Path("district_data")

if not folder.is_dir():
    print("Folder does not exist or is not a directory.")
else:
    files = folder.glob("*.csv")
    non_empty = 0
    empty_files = 0
    for file in files:
        size = file.stat().st_size
        if size == 0:
            print(f"Empty: {file}")
            empty_files += 1
        else:
            # print(file.name, size / 1024)
            non_empty += 1
    print(f"Non-Empty File count: {non_empty}")
    print(f"Empty File count: {empty_files}")