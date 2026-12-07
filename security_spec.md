# Security Specification — Sai Vandan Construction Private Limited

## 1. Data Invariants
1. **Default-Deny Baseline**: Every unmapped path inside `/databases/{database}/documents` is explicitly denied (`allow read, write: if false`).
2. **PII Isolation**: Customer enquiries (`/enquiries`) and quotation requests (`/quotations`) contain personally identifiable information (`fullName`, `mobileNumber`, `email`, `projectLocation`). They are strictly write-only for public visitors (`create` with `status == 'new'`) and readable/updatable/deletable solely by verified administrators.
3. **Draft Protection**: Unpublished records (`published == false`) across `homepageSlides`, `services`, `materials`, `materialPrices`, `constructionPackages`, `projects`, `gallery`, `testimonials`, `offers`, and `legalDocuments` are readable solely by verified administrators.
4. **Privilege Escalation Prevention**: Only verified administrators (`request.auth.token.email_verified == true` AND either bootstrapped owner `ghaneshmauryag@gmail.com` or active entry in `/administrators/{email}`) can modify `/administrators` or any catalog collection. Public users cannot self-assign admin roles.
5. **Temporal & Structural Integrity**: Document creation enforces `createdAt == request.time && updatedAt == request.time`. Public `enquiries` and `quotations` enforce strict `hasAll`, `hasOnly`, `.size()`, type checks, and valid ID regexes.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Enquiry**: Creating `/enquiries/e1` with an extra `isAdmin: true` or `adminNotes: "approved"` field -> **REJECTED** (`hasOnly`).
2. **Pre-Stamped Status Bypass on Enquiry**: Creating `/enquiries/e2` with `status: "quoted"` instead of `"new"` -> **REJECTED** (`status == 'new'`).
3. **PII Scraping List Query**: Unauthenticated or non-admin user running `getDocs(collection(db, 'enquiries'))` -> **REJECTED** (`isAdmin()`).
4. **PII Direct Get**: Non-admin authenticated user fetching `/enquiries/e1` or `/quotations/q1` -> **REJECTED** (`isAdmin()`).
5. **Spoofed Unverified Email Admin**: User with `email: "ghaneshmauryag@gmail.com"` and `email_verified: false` attempting admin write -> **REJECTED** (`isVerifiedUser()`).
6. **Self-Assigned Admin**: Non-admin user creating `/administrators/attacker@example.com` -> **REJECTED** (`isAdmin()`).
7. **Oversized Denial-of-Wallet String**: Visitor submitting a 50KB `requirements` string on `/enquiries/e3` -> **REJECTED** (`requirements.size() <= 2000`).
8. **Malformed Document ID Injection**: Visitor creating `/enquiries/../../admin` or 500-char ID -> **REJECTED** (`isValidId()`).
9. **Client Timestamp Backdating**: Visitor submitting `createdAt` in the past on `/enquiries/e4` -> **REJECTED** (`createdAt == request.time`).
10. **Draft Legal Document Leak**: Public user querying `/legalDocuments` without `where('published', '==', true)` or fetching a `published == false` doc -> **REJECTED** (`resource.data.published == true`).
11. **Catalog Tampering**: Unauthenticated or non-admin user updating `priceInr` in `/materialPrices/p1` -> **REJECTED** (`isAdmin()`).
12. **Consent Bypass on Enquiry**: Visitor submitting `/enquiries/e5` with `consentToContact: false` -> **REJECTED** (`consentToContact == true`).
