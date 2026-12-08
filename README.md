# Accordion UI Upgrade — Runnable Project

Recreation of the uploaded video **“Accordion UI Upgrade — HTML | CSS | JS”**.

## What is included
- Basic accordion with Return Policy and Shipping Time.
- Premium accordion with purple shield and delivery-truck icons.
- Plus/minus state changes.
- Smooth CSS Grid expand/collapse animation.
- Purple active-state styling and soft card shadows.
- Independent accordion items (each can be opened or closed).
- Accessible `aria-expanded` and `aria-hidden` state updates.
- Responsive layout.

## Content from the video
- Return Policy: “Returns accepted within 30 days in original condition.”
- Shipping Time: “Delivery within 3–5 business days.”

## Readable code extracted from the video

The code editor panel near the bottom shows this JavaScript logic:

```javascript
item.classList.toggle('active');
toggle.className = item.classList.contains('active')
  ? 'fa-solid fa-minus'
  : 'fa-solid fa-plus';
```

The visible CSS panel shows:

```css
.premium-body {
  display: grid;
  grid-template-rows: 0fr;
  transition:
    grid-template-rows .45s ease,
    padding .45s ease;
}

.premium-item.active .premium-body {
  grid-template-rows: 1fr;
}
```

The HTML panel visibly includes the closing button and premium body/item structure:

```html
</button>
<div class="premium-body">...</div>
</div>
<div class="premium-item">...</div>
</section>
```

These are the legible fragments; the full editor text is too small to transcribe reliably.

## Run locally
No build step or package installation required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
accordion-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source fidelity note
The project reproduces the visible interface, exact visible accordion copy and the readable
JavaScript/CSS fragments. Unreadable editor lines have been implemented as a working
reconstruction, not represented as original verbatim source code.
