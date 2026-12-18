# Snippet Sandbox

A lightweight Manifest V3 Chrome/Chromium extension that adds a hover **Save** button to code blocks on any webpage, detects the programming language, and automatically downloads and sorts the snippet into a language-specific folder.

Built for practicing examples from **MDN**, **Stack Overflow**, and docs locally without manual copy-pasting.

## Features

- **One-click download:** Hover over any `<pre>` code block and click **Save**.
- **Automatic language detection:** Detects `.js`, `.cpp`, `.html`, `.css`, `.py`, and `.sh` from CSS classes or code content (falls back to `.txt`).
- **Automatic folder sorting:** Uses a background service worker (`chrome.downloads.onDeterminingFilename`) to organize downloaded snippets into `Downloads/snippets/<ext>/` (e.g., `snippets/js/`, `snippets/cpp/`, or `snippets/other/`).
- **Dynamic page support:** Uses a `MutationObserver` so buttons attach even on dynamically loaded content.
- **Minimal permissions:** Only requests the `downloads` permission to sort saved files cleanly.

## Installation (Load Unpacked)

1. Clone or download this repository:
   ```bash
   git clone [https://github.com/ykxyz/snippet-sandbox.git](https://github.com/ykxyz/snippet-sandbox.git)
   ```
2. Open Chrome / Thorium and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the `snippet-sandbox` folder.

## Usage

1. Visit any page with code blocks.
2. Hover over a code block and click the blue **Save** button in the top-right corner.
3. The button flashes green (`Saved .ext`) and saves `snippet_<timestamp>.<ext>` straight into `Downloads/snippets/<ext>/`, ready to open in your editor.

## Files

| File | Description |
| :--- | :--- |
| `manifest.json` | Manifest V3 configuration, `downloads` permission, and background worker setup |
| `background.js` | Intercepts snippet downloads and sorts them into `snippets/<ext>/` folders |
| `content.js` | Language detection, button injection, and Blob download logic |
| `styles.css` | Hover button styling and saved-state feedback |

## License

MIT