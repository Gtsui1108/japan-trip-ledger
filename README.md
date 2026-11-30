# Private Travel Ledger

A mobile-friendly, encrypted travel expense snapshot. The daily view combines meals, attractions, local transport, shopping, flights and accommodation. Currency balances stay separate; entries with unknown dates appear under their own section.

## Deploy

Extract the package and upload its contents to the repository root. Commit the files to the branch configured for GitHub Pages. This package uses `main` and `/ (root)`.

## Data and updates

- The private ledger is stored in `ledger.enc.json`, encrypted with AES-256-GCM and a PBKDF2-SHA256 key derived from the unlock password.
- The unlock password is never included in the repository or sent to GitHub. Decryption happens locally in the browser.
- The app is a static snapshot. Updating the source spreadsheet does not automatically update this site; publish a new encrypted snapshot when records change.
- Pending amounts are excluded from settlement balances. Confirmed self-paid expenses appear in spending totals with no repayment due.
- Export creates a decrypted local JSON file at the user's request. Keep that export private.
- Upload only the files in this package. Receipts, passwords, test fixtures and decrypted data do not belong in the repository.

Release: `2026-11-30-v6`.
