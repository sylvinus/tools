# Tools

A collection of frontend-only HTML5 utilities. Everything runs in the browser — nothing is sent to a server.

## Available tools

### Dev

| Tool | Description |
|------|-------------|
| [Base64 Encode / Decode](dev/base64/) | Encode text to Base64 or decode Base64 back to text. Supports URL-safe alphabet and padding options. |

### Media

| Tool | Description |
|------|-------------|
| [Slideshow](media/slideshow/) | Drop images, PDFs, or folders to create a full-screen slideshow. Supports JPG, PNG, GIF, WebP, SVG, BMP, and PDF. |
| [Overlay](media/overlay/) | Stack images and PDF plans, drag/rotate/scale them, and hide colors you don't want to see. Auto-overlay aligns layers for you. |
| [Visual diff](media/visualdiff/) | Side-by-side diff for two PDFs (or images, treated as single-page PDFs). Matches pages across documents, highlights text changes from extracted PDF text, and flags purely visual differences (e.g. architectural drawings). |
| [Text diff](media/textdiff/) | Side-by-side text diff. Paste text or drop a file (PDF text layer, DOCX, ODT, HTML, JSON, or any text file). Word-level inline highlights, jump between change hunks, ignore-whitespace toggle. |
| [Interlace PDFs](media/interlace/) | Rebuild a double-sided scan from its two halves: pages come out A1, B1, A2, B2, … Reverse or flip a side the feeder got the wrong way round, reorder pages, then save. Pages are copied as they are, links and bookmarks kept. |
| [Sign document](media/signdoc/) | Drop a PDF or image, add hand-drawn or typed cursive signatures, drag them into place, apply to all pages, and download a signed copy. Signatures saved in localStorage for reuse. |
| [Edit PDFs](media/editpdf/) | Merge PDFs and images, reorder, rotate, mirror, duplicate, insert or delete pages. Add text (font, size, color, background, bold/italic/underline/strike), free drawing, highlights, lines, arrows, rectangles, ellipses, pasted or dropped images and signatures (drawn, typed or cleaned up from a photo, shared with Sign document), copied to every page if needed. Replace existing text by covering it. Undo/redo. Saves a PDF where original pages are copied as they are (links, bookmarks and form fields kept). |

### Board Games

| Tool | Description |
|------|-------------|
| [Game Picker](boardgames/picker/) | Load your BGG collection CSV and find what to play. Filters by player count (with BGG community recommendations), playtime, weight, and rating. |
| [Star Realms Score Counter](boardgames/starrealms/) | Two-player authority counter for Star Realms. Big scores side by side, one-tap +/- buttons, running total of recent changes. Works fullscreen on a tablet or phone in landscape. |

## Development

Start a local dev server:

```sh
make dev
```

This serves the current directory on `http://localhost:8000`. Override the port with:

```sh
make dev PORT=3000
```

## License

MIT. See [LICENSE](LICENSE) for details. Vendored third-party files (e.g. PDF.js) retain their own licenses.
