# Portfolio Media Assets

Drop your personal pictures and project screenshots in these folders so they load for all visitors on GitHub Pages:

```text
assets/
├── profile/                # Your portrait & personal photos
└── projects/
    ├── safedegrees/        # SafeDegrees screenshots / hardware photos
    ├── restocksense/       # RestockSense screenshots / hardware photos
    ├── musika-ai/          # Musika.AI screenshots
    ├── aquagas/            # AquaGas screenshots / diagrams
    └── cramrumble/         # CramRumble screenshots
```

## Two ways to add pictures

1. **Directly in the browser (instant preview & saved locally):**
   - Click **Photos** in the top navigation bar (or **Manage Photos** in the About / Projects sections).
   - Drag and drop your portrait, personal gallery pictures, or project screenshots.
   - Photos are saved automatically in your browser's IndexedDB so they persist across refreshes.

2. **Publish permanently to GitHub Pages (visible to everyone):**
   - Copy your image files into the matching folder under `assets/`.
   - Either edit `media-config.js` with the relative file paths, or click **Export media-config.js** inside the **Manage Photos** modal and replace the root `media-config.js`, then commit and push.
