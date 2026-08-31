import struct
from typing import Dict, Any, List

class ForensicParser:
    """
    Multi-Vendor DVR/NVR File System & Header Identification Engine.
    Direct binary sector inspection for DHFS, HIKFS, WFS, NVFS, VIGI, etc.
    """

    MAGIC_SIGNATURES = {
        b"DHFS": {
            "oem": "Dahua Technology",
            "fs_name": "DHFS 4.1 (Dahua File System)",
            "containers": [".dav", ".dhav", ".mp4"],
            "codecs": ["H.264 (Smart Codec)", "H.265 (H.265+)", "G.711 Audio"],
            "cluster_size": 4194304, # 4MB clusters
            "sector_size": 512,
            "max_channels": 32,
            "color": "#EF4444"
        },
        b"DHAV": {
            "oem": "Dahua / CP Plus",
            "fs_name": "DHAV Audio/Video Multiplexed Stream",
            "containers": [".dav"],
            "codecs": ["H.264", "H.265", "PCM/G.711"],
            "cluster_size": 2097152, # 2MB
            "sector_size": 512,
            "max_channels": 16,
            "color": "#06B6D4"
        },
        b"HIKF": {
            "oem": "Hikvision",
            "fs_name": "HIKFS v2.0 (Hikvision Inode FS)",
            "containers": [".264", ".mp4 (HIK)", ".dav"],
            "codecs": ["H.264+", "H.265+", "SVAC"],
            "cluster_size": 2097152, # 2MB
            "sector_size": 512,
            "max_channels": 64,
            "color": "#F43F5E"
        },
        b"WFS0": {
            "oem": "Uniview (UNV)",
            "fs_name": "WFS 0.4 (Uniview File System)",
            "containers": [".unv", ".mp4", ".ts"],
            "codecs": ["Ultra 265", "H.264"],
            "cluster_size": 4194304,
            "sector_size": 512,
            "max_channels": 32,
            "color": "#3B82F6"
        },
        b"NVFS": {
            "oem": "Honeywell Security",
            "fs_name": "Honeywell NVFS Block Storage",
            "containers": [".nvf", ".hb"],
            "codecs": ["H.264", "H.265", "MPEG4"],
            "cluster_size": 1048576, # 1MB
            "sector_size": 512,
            "max_channels": 32,
            "color": "#F59E0B"
        },
        b"VIGI": {
            "oem": "TP-Link (Tapo/VIGI)",
            "fs_name": "VIGI Raw Stream FS",
            "containers": [".mp4", ".stream"],
            "codecs": ["SmartVid H.265+", "H.264"],
            "cluster_size": 2097152,
            "sector_size": 512,
            "max_channels": 16,
            "color": "#10B981"
        }
    }

    @classmethod
    def identify_disk_header(cls, header_bytes: bytes) -> Dict[str, Any]:
        """
        Inspect the initial 4KB of a raw disk image or sector header.
        """
        if len(header_bytes) < 64:
            return {
                "detected": False,
                "oem": "Generic / Raw Stream",
                "fs_name": "RAW Unallocated Cluster Layout",
                "magic_hex": header_bytes[:16].hex(" ").upper() if header_bytes else "EMPTY",
                "confidence": 0.5,
                "channels": 4,
                "cluster_size": 1048576
            }

        # Search for magic signatures within first 2048 bytes
        for magic, spec in cls.MAGIC_SIGNATURES.items():
            pos = header_bytes.find(magic)
            if pos != -1:
                return {
                    "detected": True,
                    "oem": spec["oem"],
                    "fs_name": spec["fs_name"],
                    "magic_bytes": magic.decode("ascii", errors="ignore"),
                    "magic_hex": magic.hex(" ").upper(),
                    "signature_offset": pos,
                    "containers": spec["containers"],
                    "codecs": spec["codecs"],
                    "cluster_size": spec["cluster_size"],
                    "sector_size": spec["sector_size"],
                    "max_channels": spec["max_channels"],
                    "color": spec["color"],
                    "confidence": 0.99
                }

        # If standard magic is not found in first sector, check for NALU video start codes
        nalu_pos = header_bytes.find(b"\x00\x00\x00\x01")
        if nalu_pos != -1:
            nalu_type = header_bytes[nalu_pos + 4] & 0x1F if len(header_bytes) > nalu_pos + 4 else 0
            return {
                "detected": True,
                "oem": "Raw H.264/H.265 Stream",
                "fs_name": f"Carve-Ready Video Stream (NALU 0x{nalu_type:02X})",
                "magic_bytes": "NALU START",
                "magic_hex": "00 00 00 01",
                "signature_offset": nalu_pos,
                "containers": [".264", ".h265", ".mp4"],
                "codecs": ["H.264 AVC / H.265 HEVC"],
                "cluster_size": 2097152,
                "sector_size": 512,
                "max_channels": 8,
                "color": "#8B5CF6",
                "confidence": 0.92
            }

        return {
            "detected": False,
            "oem": "Proprietary RAW Stream",
            "fs_name": "Proprietary Block Layout (Carving Engine Required)",
            "magic_hex": header_bytes[:16].hex(" ").upper(),
            "confidence": 0.65,
            "channels": 4,
            "cluster_size": 1048576,
            "containers": [".raw", ".bin"],
            "codecs": ["Proprietary Video Codec"],
            "color": "#64748B"
        }
