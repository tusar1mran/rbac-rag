---
title: Security Incident Postmortem
department: Security
---
## Summary
A staging credential was exposed in a public code repository for roughly four hours. No production data was accessed. The credential was rotated within 40 minutes of detection.

## Root cause
A configuration file containing a service credential was committed by mistake and no secret scanning was enforced on the repository.

## Impact
Access logs showed no use of the credential by an outside party. The privacy officer concluded notification was not required.

## Actions
Enforce secret scanning on all repositories, move credentials to a secrets manager, and add a pre-commit check. Owners and due dates are tracked by the security lead.
