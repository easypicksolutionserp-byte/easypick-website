# EasyPick marketing website

Static one-page website (Home page) for EasyPick. No server code, no database.

## Folder structure
| File | Job |
|---|---|
| `index.html` | The page: menu, banner, features, sales flow, screenshots, solutions, how it works, packages, demo form, footer |
| `styles.css` | All styles in 10 numbered parts: colours, buttons, header, hero, cards, flow and tabs, packages, form and footer, animations, tablet and phone |
| `script.js` | Header shadow, phone menu, fade-in on scroll, counting numbers, sales-flow animation, screen tabs, demo form |
| `assets/` | Logo and screenshots taken from the demo (easypick-web.runasp.net) |

## How the parts work together
`index.html` loads the Google fonts, then `styles.css`, then `script.js` at the end of the page.
The layout uses flex and grid with `auto-fit`, so cards wrap by themselves on mobile, tablet, laptop and desktop. Each part of `script.js` is one `setup...()` function, all started at the bottom of the file. Elements with the class `reveal` fade in on scroll. Visitors whose device asks for less motion get a still page (`prefers-reduced-motion`).

## Test it
Open `index.html` in Chrome or Edge. To see phone size: press F12, then the phone icon (device toolbar).

## Put it online (GoDaddy shared hosting)
Upload the whole folder (keep `assets/` beside `index.html`) to `public_html` in cPanel File Manager.

## Still to do
- Real phone, WhatsApp and e-mail (now "demo").
- The demo form only shows a message; connect it to e-mail or WhatsApp in `sendDemoRequest()` in `script.js`.
- Dashboard screenshot after demo sales are entered.
- Features, Packages and Support as their own pages; Arabic version.
