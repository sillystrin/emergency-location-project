# Location Translator: Low-Entropy Alphanumeric Hashing

![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)
[![Stability: Alpha](https://img.shields.io/badge/Stability-Alpha-orange.svg)](#)

**Location Translator** is a specialized coordinate-to-string hashing system designed for high-stress, low-bandwidth environments like emergency search and rescue (SAR) and disaster response.

Traditional GPS coordinates (e.g., `40.712776, -74.005974`) are difficult to communicate over radio and prone to transcription errors. Location Translator converts these into short, deterministic, and phonetically distinct alphanumeric strings.

## 🌟 Key Innovations

- **Low-Entropy Alphabet:** Uses a custom 32-character set that excludes ambiguous characters (`0`, `O`, `1`, `I`, `8`, `B`) to prevent misinterpretation during voice transmission.
- **Spatial Locality:** Uses bit-interleaving (Morton-order curves) so that locations physically near each other produce similar hashes.
- **Variable Precision:** The length of the hash (e.g., 4, 6, or 8 characters) directly correlates to the geographic "zoom level" or accuracy required.
- **Checksum Validation:** Includes a trailing Luhn-mod-32 character to detect single-character errors or transpositions immediately.



---

## 🛠 Installation

No installation necessary: works on the website as long as the user has service.

## ⚖️ License

This work is licensed under a [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-nc-sa/4.0/).

* **Non-Commercial:** You may not use this for commercial purposes or sell it.
* **ShareAlike:** If you modify the code, you must share your version under this same license.
* **Attribution:** You must give credit to the original author.
see full license file for more information.
