# Gordon × Agnes · Encrypted Japan Ledger PWA

Static, client-side encrypted travel ledger for iPhone Safari.

## Upload to GitHub Pages
1. In your **own** GitHub account, create a new repository `japan-trip-ledger` (or choose a new clean Pages repo).
2. Extract the ZIP and upload its **contents** into the repository root (not the ZIP itself).
3. GitHub Settings > Pages > Build and deployment > Deploy from a branch > `main` > `/ (root)` > Save.
4. Open `https://<your-GitHub-username>.github.io/japan-trip-ledger/` and use Safari Share > Add to Home Screen.

**Security:** GitHub Pages is publicly reachable even if the code is stored in a private repo, depending on plan/settings. This ZIP contains AES-256-GCM **ciphertext** only; your passphrase is **not** included. Do not upload the original Google Sheets export, raw ledger JSON, unencrypted PDF, or password. Use a strong unique password supplied separately in your private chat.

## Notes
- Snapshot: 2026-11-29. Google Sheets is the source of truth; this snapshot does **not** automatically sync.
- Confirmed net: Agnes owes Gordon JPY 14,903 and HKD 516.87, calculated separately.
- Pending items remain excluded.
- To update, rebuild the encrypted snapshot from Google Sheets and replace `ledger.enc.json` (and increment cache version).
