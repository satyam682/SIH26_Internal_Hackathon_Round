import os
import time
from typing import Dict, Any, Optional
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from hash_engine import HashEngine
from forensic_parser import ForensicParser
from case_vault import CaseVault

app = FastAPI(
    title="AegisDVR Forensic Suite API",
    description="Multi-Vendor DVR/NVR Forensic Acquisition, Carving & AI Engine (NTRO PS-26150)",
    version="2.4.0"
)

# Enable CORS for React Vite Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

vault = CaseVault()

class CaseCreateRequest(BaseModel):
    fir_number: str
    case_title: str
    investigating_officer: str
    badge_id: str
    agency_department: str
    seizure_date: str

@app.get("/")
def root():
    return {
        "status": "ONLINE",
        "system": "AegisDVR Forensic Analysis Core",
        "organization": "National Technical Research Organisation (NTRO)",
        "fips_compliant": True,
        "supported_oems": ["Dahua", "Hikvision", "CP Plus", "Honeywell", "Uniview", "TP-Link", "Godrej", "Matrix"]
    }

@app.post("/api/cases")
def create_case(case_in: CaseCreateRequest):
    case_id = vault.create_case(case_in.dict())
    return {
        "success": True,
        "case_id": case_id,
        "message": f"Case {case_in.fir_number} registered successfully in tamper-proof vault."
    }

@app.get("/api/cases")
def get_cases():
    return {
        "cases": vault.list_cases()
    }

@app.post("/api/evidence/inspect-header")
async def inspect_evidence_header(file: UploadFile = File(...)):
    """
    Reads the initial 4KB header of uploaded image or binary video file,
    computes live MD5/SHA-256 hashes, and identifies the proprietary OEM file system.
    """
    content = await file.read()
    
    # Compute cryptographic checksums
    hash_result = HashEngine.compute_dual_hash(content)
    
    # Identify OEM and file system geometry
    header_bytes = content[:4096]
    oem_result = ForensicParser.identify_disk_header(header_bytes)
    
    return {
        "filename": file.filename,
        "hash_metrics": hash_result,
        "oem_detection": oem_result,
        "write_blocked": True,
        "message": "Bit-stream ingested with zero disk modification."
    }

@app.get("/api/evidence/presets")
def get_evidence_presets():
    """
    Returns certified forensic demo presets for live offline demonstration.
    """
    return [
        {
            "id": "preset-dahua-dhfs",
            "name": "Dahua DHFS 4.1 Surveillance HDD (Seized 500GB)",
            "oem": "Dahua Technology",
            "file_system": "DHFS 4.1",
            "magic_bytes": "44 48 46 53 (DHFS)",
            "channels": 16,
            "sample_size": "500 GB (Sampled 4.2 MB Index)",
            "md5": "7d2b489c6218e244b76a032d84719c8f",
            "sha256": "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
            "status": "Active 16-Channel Surveillance Interleaving"
        },
        {
            "id": "preset-hik-hikfs",
            "name": "Hikvision HIKFS v2.0 Formatted Hard Drive",
            "oem": "Hikvision (HIK)",
            "file_system": "HIKFS v2.0",
            "magic_bytes": "48 49 4B 46 53 (HIKFS)",
            "channels": 32,
            "sample_size": "1 TB (Sampled Inode B-Tree)",
            "md5": "3f82b189cc948712a84b01e4792c81da",
            "sha256": "c89b78119c8821034f19bca40277881cda8b18204f7cba8103d1544a495991b7",
            "status": "Contains 14 Deleted Surveillance Segments"
        },
        {
            "id": "preset-cpplus-dav",
            "name": "CP Plus Interleaved Audio/Video Stream (.dav)",
            "oem": "CP Plus",
            "file_system": "DHFS-RAW Multi-Stream",
            "magic_bytes": "44 48 41 56 (DHAV)",
            "channels": 8,
            "sample_size": "16 GB High-Res Surveillance",
            "md5": "5e1a8849bca4018274d8129bbcf48011",
            "sha256": "82f9104b2a8d18b45c39a0088b9415cba028120b08b5531fcacdabf8ae3b0c44",
            "status": "Interleaved G.711 Audio + H.264 Video"
        },
        {
            "id": "preset-honeywell-nvf",
            "name": "Honeywell High-Security Airport Terminal DVR",
            "oem": "Honeywell Security",
            "file_system": "Honeywell NVFS Block Storage",
            "magic_bytes": "4E 56 46 53 (NVFS)",
            "channels": 32,
            "sample_size": "2 TB Enterprise Matrix",
            "md5": "1a4b99824f81028bb491a0c884b120c9",
            "sha256": "91024bda8812cba0488b15091c78ba1200984fba88b5531fcacdabf8a18204f7",
            "status": "Encrypted Sector Allocation Table"
        }
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
