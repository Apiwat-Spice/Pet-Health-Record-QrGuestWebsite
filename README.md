# 🔗 Pet Health Record — QR Guest Website

A lightweight Express + EJS public web portal that lets anyone scan a pet's QR code to view privacy-filtered pet details and download official PDF summaries or Excel treatment histories—no login required.

**Live Demo:** https://pet-health-record-qr-guest-website.vercel.app

> **Part of the Pet Health Record Ecosystem**
> This repository is one of three connected applications sharing a unified **Supabase** database to serve pet owners, veterinary clinics, and public QR viewers:
>
> | Repository | Role | Users |
> | :--- | :--- | :--- |
> | [**Pets-Health-Record-MobileApp**](https://github.com/Apiwat-Spice/Pets-Health-Record-MobileApp) | Mobile App + REST API | Pet Owners |
> | [**Pet-Health-Record-ClinicWebSite**](https://github.com/Apiwat-Spice/Pet-Health-Record-ClinicWebSite) | Clinic Management Web Portal | Vets & Clinic Staff |
> | [**Pet-Health-Record-QrGuestWebsite**](https://github.com/Apiwat-Spice/Pet-Health-Record-QrGuestWebsite) *(this repo)* | Public QR Profile & PDF/Excel Export | Anyone scanning a pet's QR code |

---

## ✨ Features / Why Use It

When a pet is lost, boarding, or visiting a new vet, responders need fast access to medical and contact details without installing an app or creating an account—while owners still stay in control of their privacy.

- **Zero-Login QR Profile View**: Instant server-rendered pet profile page accessed via `/guest/pet/:qr_code`.
- **Owner-Controlled Field Privacy**: Reads per-field visibility flags from the shared `ShowQr` table (managed from [Pets-Health-Record-MobileApp](https://github.com/Apiwat-Spice/Pets-Health-Record-MobileApp)), masking hidden fields so private details are never exposed.
- **Dynamic QR Code Image Endpoint**: Generates ready-to-print 400×400 PNG QR codes on the fly (`/guest/pet/:qr_code/qr.png`).
- **Thai-Ready PDF Export**: Streams a formatted A4 PDF (`pet-information.pdf`) rendered with `NotoSansThai-Regular.ttf` via PDFKit, respecting all privacy settings.
- **Styled Excel Treatment History Export**: Exports completed clinic visits (`Finish` / `Completed` records written by [Pet-Health-Record-ClinicWebSite](https://github.com/Apiwat-Spice/Pet-Health-Record-ClinicWebSite)) to a color-coded, auto-filtered `.xlsx` file (`pet-treatment-history.xlsx`) using ExcelJS.
- **Vercel Serverless Ready**: Exports the Express `app` cleanly for zero-config deployment on Vercel as well as local Node execution.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ and **npm**
- Access to the shared **Supabase** database (`pets`, `ShowQr`, `pet_owners`, `users`, `visit_records`, `appointments`)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Apiwat-Spice/Pet-Health-Record-QrGuestWebsite.git
   cd Pet-Health-Record-QrGuestWebsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   PORT=3001
   PUBLIC_BASE_URL=http://localhost:3001
   ```

4. **Start the server**
   ```bash
   npm start
   # Or with auto-reload during development:
   npx nodemon server.js
   ```

---

## 💡 Usage

Replace `<QR_CODE>` with a valid `qr_code` from the `pets` table (generated via the mobile app or clinic portal).

| Action | Input (HTTP Request) | Output |
| :--- | :--- | :--- |
| **View Guest Profile** | `GET /guest/pet/<QR_CODE>` | Rendered HTML page showing only owner-enabled pet & contact fields |
| **Generate QR PNG** | `GET /guest/pet/<QR_CODE>/qr.png` | `image/png` (400×400 QR linking to `/guest/pet/<QR_CODE>`) |
| **Download Pet PDF** | `GET /guest/pet/<QR_CODE>/download/pdf` | `application/pdf` download (`pet-information.pdf`) |
| **Download History Excel** | `GET /guest/pet/<QR_CODE>/download/excel` | `.xlsx` download (`pet-treatment-history.xlsx`) with all completed visits |

**Quick `curl` test:**
```bash
# Input: fetch generated QR PNG for a pet
curl -I http://localhost:3001/guest/pet/PET-4-1792971992-50C3/qr.png

# Output (when QR code exists):
# HTTP/1.1 200 OK
# Content-Type: image/png

# Input: download treatment history spreadsheet
curl -o pet-treatment-history.xlsx \
  http://localhost:3001/guest/pet/PET-4-1792971992-50C3/download/excel
```

> If a `qr_code` is invalid or has been reset by the owner in the mobile app, the server returns `404` and displays a "pet not found" state.

---

## ⚙️ Configuration

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `SUPABASE_URL` | Yes | — | Shared Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | — | Supabase Service Role key for querying pet, privacy, and visit tables |
| `PORT` | No | `3001` | Local HTTP port when running `node server.js` directly |
| `PUBLIC_BASE_URL` | No | `${req.protocol}://${req.get('host')}` | Canonical public domain embedded inside QR codes generated by `/qr.png` (e.g., `https://pet-health-record-qr-guest-website.vercel.app`) |

---

## 🤝 Contributing & License

### Contributing

1. Fork this repository.
2. Create a feature branch: `git checkout -b feat/your-feature`.
3. Test all four endpoints (`/guest/pet/:qr_code`, `/qr.png`, `/download/pdf`, `/download/excel`) with both enabled and disabled `ShowQr` fields.
4. Push to your branch and open a Pull Request.

Because privacy flags and visit records originate from [Pets-Health-Record-MobileApp](https://github.com/Apiwat-Spice/Pets-Health-Record-MobileApp) and [Pet-Health-Record-ClinicWebSite](https://github.com/Apiwat-Spice/Pet-Health-Record-ClinicWebSite), ensure any schema changes remain backward-compatible across all three repos.

### License

Distributed under the **MIT License**. See [LICENSE](./LICENSE) for details.
