export interface ComplianceStandard {
  id: string;
  title: string;
  authority: string;
  scope: string;
  badge: string;
  description: string;
  ourImplementation: string;
  keyArticles: string[];
}

export const COMPLIANCE_STANDARDS: ComplianceStandard[] = [
  {
    id: 'bsa-2023',
    title: 'Bharatiya Sakshya Adhiniyam (BSA 2023)',
    authority: 'Ministry of Law & Justice, Govt. of India',
    scope: 'Section 63 (Admissibility of Electronic Records in Court)',
    badge: 'Mandatory Indian Law',
    description: 'Replaces Section 65B of the Indian Evidence Act (1872), establishing strict modern standards for electronic and digital surveillance evidence admissibility in Indian courts.',
    ourImplementation: 'Automated 1-click generation of the statutory digital evidence certificate signed by the forensic examiner with verified SHA-256 hash chains.',
    keyArticles: ['Section 63(1) - Electronic Record Definition', 'Section 63(4) - Certificate of Authenticity', 'Preservation of Original Hash']
  },
  {
    id: 'iea-65b',
    title: 'Indian Evidence Act - Section 65B',
    authority: 'Supreme Court of India (Arjun Panditrao Precedent)',
    scope: 'Secondary Digital Evidence Certification',
    badge: 'Supreme Court Precedent',
    description: 'Statutory mandate requiring contemporaneous certificate of device operation, absence of software manipulation, and cryptographic verification.',
    ourImplementation: 'Built-in legal template engine that auto-populates exact DVR serial numbers, sector addresses, write-blocker statuses, and cryptographic checksums.',
    keyArticles: ['Condition of Working Device', 'Continuous Custody Proof', 'Examiner Oath Statement']
  },
  {
    id: 'iso-27037',
    title: 'ISO/IEC 27037:2012 Guidelines',
    authority: 'International Organization for Standardization',
    scope: 'Handling of Digital Evidence (Identification, Collection, Acquisition & Preservation)',
    badge: 'International Standard',
    description: 'The global benchmark for digital forensics labs ensuring that seized electronic evidence remains repeatable, reproducible, and verifiable.',
    ourImplementation: 'Strict write-blocked ingestion, live dual hashing (MD5 + SHA-256), and immutable audit logs that comply with global accreditation audits.',
    keyArticles: ['Principle of Repeatability', 'Cryptographic Verification', 'Chain of Custody Integrity']
  },
  {
    id: 'nist-800-86',
    title: 'NIST SP 800-86 Video Forensics',
    authority: 'National Institute of Standards and Technology (USA)',
    scope: 'Guide to Integrating Forensic Techniques into Incident Response',
    badge: 'Defense & FIPS Grade',
    description: 'Guidelines for preserving video streams, isolating frame artifacts, and reconstructing damaged media containers during digital crime investigations.',
    ourImplementation: 'NALU stream carving algorithms adhere to NIST standards for zero-loss bit-stream recovery and transparent audit logging.',
    keyArticles: ['Data Preservation Standards', 'Unallocated Sector Analysis', 'Verification Reporting']
  }
];
