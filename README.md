# Thrive Psychotherapy Centre homepage prototype

This is the standalone, semantic source prototype for the future Talkerstein Custom Theme Editor WordPress theme.

## Preview

From this folder, run:

```sh
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Conversion notes

- Each future managed Elementor block is an independent top-level `<section>`.
- Global tokens and reusable components live in `assets/css/page-home.css`.
- Page behavior is scoped and idempotent in `assets/js/home.js`.
- All editable content uses semantic text, links, images, and buttons.
- Replace the stock therapist portrait and booking placeholder before launch.
