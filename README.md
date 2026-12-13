# EasyPick marketing website

Static website for EasyPick: a Home page and a User manual page. No server code, no database.
Live at https://easypicksolutions.com (GitHub Pages).

## Folder structure
| File | Job |
|---|---|
| `index.html` | The page: menu, banner, features, sales flow, screenshots, solutions, how it works, packages, demo form, footer |
| `styles.css` | All styles in 10 numbered parts: colours, buttons, header, hero, cards, flow and tabs, packages, form and footer, animations, tablet and phone |
| `script.js` | Every page: header shadow, phone menu. Home page only: fade-in, counting numbers, sales flow, screen tabs, demo form (sent by Web3Forms), country contacts |
| `user-manual.html` | User manual page. **Made by** `tools/build_manual.py` - do not edit by hand |
| `manual.css` | Styles only for the manual: banner and search, job cards, contents list, notes, tables, phone panel, print |
| `manual.js` | Manual search, contents that follow your reading place, contents panel on phone and tablet |
| `tools/build_manual.py` | Turns `EasyPick-Full-User-Manual.md` into `user-manual.html` |
| `tools/manual_template.html` | Layout of the manual page (header, search, job cards, footer) |
| `assets/` | Logo and screenshots taken from the demo (easypick-web.runasp.net) |

## How the parts work together
`index.html` loads the Google fonts, then `styles.css`, then `script.js` at the end of the page.
The layout uses flex and grid with `auto-fit`, so cards wrap by themselves on mobile, tablet, laptop and desktop. Each part of `script.js` is one `setup...()` function, all started at the bottom of the file. Elements with the class `reveal` fade in on scroll. Visitors whose device asks for less motion get a still page (`prefers-reduced-motion`).

## Update the user manual
When `EasyPick-Full-User-Manual.md` changes:
```
pip install markdown
python tools/build_manual.py "D:\EasyPick.Api\EasyPick.Next\Docs\UserManual\EasyPick-Full-User-Manual.md"
```
Then upload the new `user-manual.html`.

## Test it
Open `index.html` in Chrome or Edge. To see phone size: press F12, then the phone icon (device toolbar).

## Put it online (GitHub Pages)
Upload the changed files to the GitHub repository `easypick-website` (keep `assets/` and `tools/` beside `index.html`). The site updates in 1-2 minutes; press Ctrl + F5 to see it.

## Still to do
- Phone and WhatsApp numbers per country (`CONTACTS` in `script.js`).
- Dashboard screenshot after demo sales are entered.
- Features and Packages as their own pages; Arabic version.
