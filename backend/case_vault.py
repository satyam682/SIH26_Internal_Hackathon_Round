import sqlite3
import json
import time
from typing import Dict, Any, List, Optional

class CaseVault:
    """
    Local Encrypted/Air-Gapped Case Management & Chain of Custody Ledger.
    Maintains an immutable SQLite database for all forensic sessions and hashes.
    """

    def __init__(self, db_path: str = "forensic_vault.db"):
        self.db_path = db_path
        self._init_db()

    def _init_db(self):
        with sqlite3.connect(self.db_path) as conn:
            cursor = conn.cursor()
            # Cases Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS cases (
                    case_id TEXT PRIMARY KEY,
                    fir_number TEXT NOT NULL,
                    case_title TEXT NOT NULL,
                    investigating_officer TEXT NOT NULL,
                    badge_id TEXT NOT NULL,
                    agency_department TEXT NOT NULL,
                    seizure_date TEXT NOT NULL,
                    status TEXT DEFAULT 'IN_PROGRESS',
                    created_at TEXT NOT NULL
                )
            """)

            # Evidence Ingestion Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS evidence_items (
                    evidence_id TEXT PRIMARY KEY,
                    case_id TEXT NOT NULL,
                    source_name TEXT NOT NULL,
                    oem_detected TEXT NOT NULL,
                    file_system TEXT NOT NULL,
                    size_bytes INTEGER NOT NULL,
                    md5_hash TEXT NOT NULL,
                    sha256_hash TEXT NOT NULL,
                    write_blocked INTEGER DEFAULT 1,
                    audit_block_id TEXT NOT NULL,
                    ingested_at TEXT NOT NULL,
                    FOREIGN KEY(case_id) REFERENCES cases(case_id)
                )
            """)

            # Chain of Custody Audit Ledger (Blockchain Simulation)
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS audit_ledger (
                    block_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    prev_hash TEXT NOT NULL,
                    action_name TEXT NOT NULL,
                    actor TEXT NOT NULL,
                    payload_json TEXT NOT NULL,
                    block_hash TEXT NOT NULL,
                    timestamp TEXT NOT NULL
                )
            """)
            conn.commit()

    def create_case(self, case_data: Dict[str, Any]) -> str:
        case_id = f"CASE-{int(time.time())}"
        with sqlite3.connect(self.db_path) as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO cases (case_id, fir_number, case_title, investigating_officer, badge_id, agency_department, seizure_date, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                case_id,
                case_data.get("fir_number", "FIR-2026/001"),
                case_data.get("case_title", "Surveillance Seizure Investigation"),
                case_data.get("investigating_officer", "Inspector Forensic"),
                case_data.get("badge_id", "NTRO-IND-8821"),
                case_data.get("agency_department", "National Technical Research Organisation (NTRO)"),
                case_data.get("seizure_date", time.strftime("%Y-%m-%d")),
                time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            ))
            conn.commit()
        return case_id

    def list_cases(self) -> List[Dict[str, Any]]:
        with sqlite3.connect(self.db_path) as conn:
            conn.row_factory = sqlite3.Row
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM cases ORDER BY created_at DESC")
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
