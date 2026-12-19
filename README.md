# Lighthouse (`getmap.live`)
**A voice-safe, checksum-verified spatial hashing system built for high-stress emergencies and zero-data environments.**

![License: CC BY-NC-SA 4.0](https://shields.io)
![Status: Active Prototype](https://shields.io)

🌐 **Live Demo:** [getmap.live](https://getmap.live)

---

## 🚨 The Problem
When hikers, off-roaders, or drivers get stranded in remote areas, jurisdiction handoffs and legacy dispatch systems often force callers to read raw GPS coordinates aloud over weak phone or radio connections. 

A single formatting mix-up (e.g., reading **Degrees, Minutes, Seconds** while a dispatcher enters **Decimal Degrees**) can shift a plotted rescue location by **15 to 30+ miles**. Even existing grid systems like Google's **Plus Codes** lack built-in error detection—meaning one misheard letter over a static-filled call silently points rescuers to the wrong place.

## 💡 The Solution
**Lighthouse** converts raw latitude and longitude into short, deterministic, voice-safe alphanumeric codes entirely client-side—with zero backend or database required.

### Key Features
* **Voice-Safe 32-Character Alphabet:** Excludes visually and phonetically ambiguous characters (`0`, `O`, `1`, `I`, `8`, `B`) to prevent misinterpretation during voice transmission.
* **Automatic Phonetic Word Readout:** Displays clear phonetic words (*Alpha, Bravo, Charlie...*) alongside every generated code so stressed callers never have to guess how to spell letters over a weak signal.
* **Built-In Luhn-mod-32 Checksum:** Appends a validation character that immediately flags single-character typos or transposed digits—catching human error before search teams deploy.
* **Spatial Locality (Morton-Order Curves):** Uses bit-interleaving so physically adjacent locations share similar prefixes, giving dispatchers immediate regional context.
* **Variable Precision:** Adjusts code length (4, 6, or 8+ characters) to match the required zoom level, from broad search grids down to a few meters.
* **100% Client-Side & Zero-Dependency:** Runs pure math in TypeScript with no map tiles, API keys, or server round-trips required.

---

## 📊 How It Compares

| Feature | Raw GPS (DMS / Decimal) | Google Plus Codes | **Lighthouse (`getmap.live`)** |
| :--- | :---: | :---: | :---: |
| **Voice-Friendly Length** | ❌ Long, symbol-heavy | ✅ Short alphanumeric | ✅ Short alphanumeric |
| **Ambiguous Characters Removed** | ❌ No | ✅ Yes | ✅ Yes (`0/O`, `1/I`, `8/B` excluded) |
| **Phonetic Readout Helper** | ❌ None | ❌ None | ✅ **Built-in word readout** |
| **Built-In Typo Checksum** | ❌ None | ❌ None | ✅ **Luhn-mod-32 validation** |
| **Works Offline / Zero Database** | ✅ Yes | ✅ Yes | ✅ Yes |

---

## 🚀 Getting Started

### Run Locally
```bash
# Clone the repository
git clone https://github.com
cd emergency-location-project

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build for Production
```bash
npm run build
```

---

## 🗺️ Roadmap
* [ ] **Offline PWA Caching:** Service worker support so the app loads instantaneously in dead zones after one visit.
* [ ] **NATO Phonetic Readout:** Automatic phonetic spelling (*e.g., Kilo - Seven - Mike*) beneath every generated hash.
* [ ] **Offline Breadcrumb Backtracker:** Passive 20-step hash logging with a one-tap **"Retrace Steps"** compass arrow to guide lost hikers back to their starting point without map tiles.

---

## ⚖️ License
This project is licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](https://creativecommons.org).
