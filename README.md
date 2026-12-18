# Snippet Sandbox

A lightweight Manifest V3 Chrome/Chromium extension that adds a hover **Save** button to code blocks on any webpage, detects the programming language, and downloads the snippet as a ready-to-run file.

Built for practicing examples from **The Odin Project**, **MDN**, **Stack Overflow**, and docs locally without manual copy-pasting.

## Features

- **One-click download:** Hover over any `<pre>` code block and click **Save**.
- **Automatic language detection:** Detects `.js`, `.cpp`, `.html`, `.css`, `.py`, and `.sh` from CSS classes or code content (falls back to `.txt`).
- **Dynamic page support:** Uses a `MutationObserver` so buttons attach even on dynamically loaded content.
- **Zero extra permissions:** Uses standard Blob downloads directly from the content script.

## Installation (Load Unpacked)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/ykxyz/snippet-sandbox.git
   ```
2. Open Chrome / Thorium and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the `snippet-sandbox` folder.

## Usage

1. Visit any page with code blocks (e.g., The Odin Project, MDN).
2. Hover over a code block and click the blue **Save** button in the top-right corner.
3. The button flashes green (`Saved .ext`) and downloads `snippet_<timestamp>.<ext>` to your Downloads folder, ready to open in your editor.

## Files

| File | Description |
| :--- | :--- |
| `manifest.json` | Manifest V3 configuration and content script rules |
| `content.js` | Language detection, button injection, and Blob download logic |
| `styles.css` | Hover button styling and saved-state feedback |

## License

Personal / MIT