# Security Specification: WAYZZY Rider Applications

## Data Invariants
1. Applications can only be created by unauthenticated or authenticated users (public submission).
2. Once submitted, an application's `submittedAt` and `riderHandle` are immutable.
3. Only authorized admins can list or read applications.
4. The `status` field can only be "pending" on creation and can only be modified by admins.

## The Dirty Dozen Payloads (Rejection Targets)
1. **Unauthenticated Read**: Attempt to `list` /applications without being an admin.
2. **Identity Spoofing**: Attempt to specify `submittedAt` as a past date (must be `request.time`).
3. **Ghost Field**: Attempt to inject `isApproved: true` into the application document.
4. **ID Poisoning**: Attempt to use a 1MB string as a document ID.
5. **Status Hijack**: A submitter attempting to set `status: "accepted"` on create.
6. **Admin Escalation**: An unauthenticated user attempting to write themselves into `/admins/`.
7. **PII Leak**: A non-admin attempting to `get` a specific application by ID.
8. **Resource Exhaustion**: Sending a `riderHandle` string larger than 128 characters.
9. **Update Bypass**: Attempting to change the `videoLink` after submission.
10. **Query Scraping**: Attempting to list applications without any filters (even if signed in, but not admin).
11. **Relational Break**: Creating an application with a reference to a non-existent project (N/A here, but logic check).
12. **Malicious Link**: Submitting a `videoLink` that is not a valid URL string.

## Test Strategy
Verified via `firestore.rules`.
