# Avatar Generator (React + Vite)

A modern avatar generator built with **React and Vite**, allowing users to generate illustrated and realistic avatars, copy image links, and download avatars while correctly handling real-world browser security constraints.

This project intentionally demonstrates **advanced frontend platform knowledge** such as CORS behavior, Clipboard API limitations, SVG interoperability, and proper UX tradeoffs.

---

## Live Demo

🔗 **Live URL:**  
https://<your-username>.github.io/<your-repo-name>/

---

## Features

- 🎨 Generate **illustrated avatars** using DiceBear
- 🧑 Generate **realistic avatars** using RandomUser API
- 🔁 Regenerate avatars with one click
- 🔗 Copy **image links** to clipboard (reliable across browsers)
- ⬇️ Download avatars (SVG & images)
- 🌙 Dark, modern UI with gradients and glassmorphism
- 🔔 Toast notifications using React Toastify
- ⚡ Fast development with Vite + HMR

---

## Why Image Links Instead of Image Copy?

Modern browsers enforce strict security rules:

- Cross-origin images cannot be accessed as raw pixel data
- Canvas operations are blocked for third-party images (CORS)
- Clipboard support for SVG images is inconsistent across platforms

### Design decision

- **Illustrated avatars:** rendered from SVG blobs
- **Realistic avatars:** link-only copy (guaranteed to work everywhere)

This ensures:
- No silent failures
- Predictable UX
- Browser-compliant behavior

---

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Toastify
- DiceBear API
- RandomUser API
- GitHub Pages (deployment)

---

## Project Structure

