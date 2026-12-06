# DOTTECH 2026 - Digital Invitations

<p align="center">
  <img src="images/readme-banner.svg" alt="Animated DOTTECH 2026 neon banner" width="100%">
</p>

<p align="center">
  A cyberpunk-style invitation site for DOTTECH 2026, with department-specific pages, QR sharing, and an admin editor.
</p>

<p align="center">
  <a href="https://dottech-invitation.vercel.app">Open the live site</a>
</p>

## What it does

- Shows a public invitation or a department-specific invitation.
- Lets visitors open event descriptions and scan department or public QR codes.
- Provides an admin panel to create, edit, and delete invitations.
- Stores invitation data in Firebase Realtime Database.
- Supports JSON backup export and import.
- Uses animated canvas and CSS effects, with reduced background effects on smaller or lower-powered devices.

## Tech

HTML, CSS, browser JavaScript, Firebase Realtime Database, QRCode.js, Vercel serverless functions, and Node.js `crypto` for server-side password verification.

## Admin access

Open the login by visiting the site with `?secret=admin` or pressing **Ctrl+Shift+A**, then enter the admin password.

The password itself is not stored in the code. The login API at `api/admin-login.js` hashes the submitted password and compares it with the server environment variable `ADMIN_PASSWORD_HASH`. Set this variable in Vercel as a **Secret**. Its value must be the lowercase, 64-character SHA-256 hash of your password. Use a strong, unique password and do not commit the hash or password to the repository.

To calculate the hash in PowerShell without displaying the password while typing:

```powershell
$secure = Read-Host "Enter new admin password" -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try {
  $plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
  $sha = [Security.Cryptography.SHA256]::Create()
  $hash = [BitConverter]::ToString($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($plain))).Replace("-", "").ToLowerInvariant()
  Write-Output $hash
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
}
```

Add the resulting hash in **Vercel > Project > Settings > Environment Variables** with key `ADMIN_PASSWORD_HASH`, select the deployment environments you use, save, and redeploy. Sign in with the password you entered at the PowerShell prompt, not the hash.

## Firebase and deployment setup

1. Create or select a Firebase project and enable Realtime Database.
2. In Vercel, configure the Firebase web app values as environment variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_DATABASE_URL`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
3. Set `ADMIN_PASSWORD_HASH` as described above. The Firebase config endpoint is `api/config.js`; it reads the Firebase variables and exposes the web config needed by the browser.
4. Deploy the repository to Vercel. After changing environment variables, redeploy for the changes to take effect.
5. Open the deployed site and check that invitations load and admin login works.

## Invitation links

- Public invitation: `https://dottech-invitation.vercel.app/`
- Department invitation: `https://dottech-invitation.vercel.app/?dept=CSE` (replace `CSE` with the department ID)
- Admin login prompt: `https://dottech-invitation.vercel.app/?secret=admin`

The admin panel can also generate QR codes for public and department invitation links.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and CDN scripts |
| `style.css` | Layout, responsive styles, and visual effects |
| `script.js` | Invitation display, Firebase data access, admin UI, QR codes, and backups |
| `api/config.js` | Returns Firebase web configuration from Vercel environment variables |
| `api/admin-login.js` | Verifies the admin password hash on the server |
| `images/` | Project logos and README banner |
| `vercel.json` | Deployment response headers |

---

<p align="center"><strong>DOTTECH 2026 - Made for the next wave of ideas.</strong></p>
