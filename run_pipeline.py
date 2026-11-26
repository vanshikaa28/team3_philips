"""
SpendSense AI - Main Pipeline Runner
Philips Hackathon Solution

Executes the entire end-to-end data pipeline:
1. Ingestion, Cleaning & Relational Joins (etl.py)
2. Statistical Deviation & Anomaly Detection (analytics.py)
3. Excel & Dashboard JSON Generation (export_engine.py)
4. Synchronization with Frontend
"""

import os
import shutil
import subprocess
import sys
from etl import run_etl
from analytics import run_analytics
from export_engine import export_all

def main():
    print("=" * 70)
    print(" SPENDSENSE AI - PHILIPS BUSINESS DEVIATION & COMMENTARY PIPELINE")
    print("=" * 70)
    
    # Run export engine which orchestrates ETL and Analytics
    excel_path, json_path = export_all()
    
    # Sync with frontend data folder
    target_data_dir = os.path.join("frontend", "src", "data")
    os.makedirs(target_data_dir, exist_ok=True)
    target_json_path = os.path.join(target_data_dir, "dashboard_data.json")
    shutil.copy(json_path, target_json_path)
    print(f"[Pipeline] Synchronized {json_path} -> {target_json_path}")
    
    print("\n" + "=" * 70)
    print(" PIPELINE EXECUTION COMPLETED SUCCESSFULLY!")
    print(f" 1. Transformed Excel: {excel_path} (Ready for submission)")
    print(f" 2. Dashboard JSON:    {json_path}")
    print(f" 3. React App:         frontend/ (Run 'npm run dev' to launch)")
    print("=" * 70)

if __name__ == "__main__":
    main()
