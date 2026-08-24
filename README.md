# Supplier Evidence Access Assurance Attestation Control Platform

## The Problem

Supplier evidence access controls require an accountable attestation that confirms what was reviewed, who endorsed the conclusion, and which custodian accepted the evidence basis. Without a structured lifecycle, assurance statements may lack traceable review and closure records.

## The Solution

This service governs an assurance attestation through submission, control review, authority endorsement, evidence custodian attestation, and compliance closure. Every accepted mutation checks the accountable role and predecessor state, records a reference, appends an audit event, and persists atomically.

## Live Demo and Tech Stack

Start the service and visit `http://localhost:65400/health` to confirm readiness. The stack uses Node.js 22, Express 5, ESM JavaScript, atomic JSON persistence, Vitest, and GitHub Actions.

| Layer | Implementation | Responsibility |
| --- | --- | --- |
| HTTP API | Express 5 | Attestation lifecycle routes and errors |
| Control domain | ESM JavaScript | Role gates, state rules, and audit events |
| Persistence | Node file system | Temporary snapshot and atomic rename |
| Verification | Vitest and GitHub Actions | Domain tests and continuous integration |

## Local Setup and Run Instructions

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-evidence-access-assurance-attestation-control-platform.git
cd supplier-evidence-access-assurance-attestation-control-platform
npm install
npm test
npm start
```

The service binds to `0.0.0.0:65400` for approved local area network use.

## System Documentation

### System Architecture Diagram
```mermaid
flowchart LR
  Submitter[Attestation Submitter] --> API[Express REST API]
  Reviewer[Control Reviewer] --> API
  Authority[Assurance Authority] --> API
  Custodian[Evidence Custodian] --> API
  Closer[Compliance Closer] --> API
  API --> Domain[AssuranceAttestationService]
  Domain --> Store[AtomicJsonStore]
  Store --> File[(attestations.json)]
```

### Entity-Relationship Diagram
```mermaid
erDiagram
  ATTESTATION ||--o{ AUDIT_EVENT : records
  ATTESTATION { string id PK string supplier string evidenceReference string controlStatement string coveragePeriod string status }
  AUDIT_EVENT { string id PK string type string actorId string actorRole string occurredAt }
```

### Data Flow Diagram
```mermaid
flowchart TD
  A[Attestation submitted] --> B[Control reviewed]
  B --> C[Authority endorsed]
  C --> D[Evidence attested]
  D --> E[Compliance closed]
  E --> F[Atomic attestation snapshot]
```

### Use Case Diagram
```mermaid
flowchart LR
  Submitter --> Submit[Submit attestation]
  Reviewer --> Review[Review control]
  Authority --> Endorse[Endorse conclusion]
  Custodian --> Attest[Attest evidence]
  Closer --> Close[Close compliance case]
```

### Sequence Diagram
```mermaid
sequenceDiagram
  participant S as Submitter
  participant R as Reviewer
  participant A as Authority
  participant C as Custodian
  participant L as Closer
  participant API as API
  participant Store as Atomic Store
  S->>API: Submit attestation
  R->>API: Review control
  A->>API: Endorse conclusion
  C->>API: Attest evidence
  L->>API: Close compliance case
  API->>Store: Persist audit snapshot
```

## Owner

Created and maintained by Kholipha Ahmmad Al-Amin.

Software Engineer and AI Specialist

Founder and CEO of EquiSaaS BD

Principal Consultant at AR IT Consultancy

Full Stack Developer and SaaS Product Builder

### Official links

Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/

GitHub: https://github.com/kholipha-ahmmad-al-amin

LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin

X: https://x.com/al_amin5519

Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin

Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin

## Ownership

This project was created and is maintained by Kholipha Ahmmad Al-Amin.

