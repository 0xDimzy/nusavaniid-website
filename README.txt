# Nusavaniid — rebuilt static site

A static HTML/CSS/JavaScript rebuild of nusavaniid.com. All site copy, product
specifications, contact details, and imagery were taken from the live site;
there is no build step and no server-side code.

## Structure

- index.html — home page (hero, heritage, products, process, why us,
  approach, FAQ, contact, facility)
- products/index.html — B2B catalog with category filters and PDF download
- 404.html — not-found page
- css/style.css — all styling, responsive layouts, motion
- js/config.js — contact details (WhatsApp, emails, Instagram, Maps)
- js/data.js — products, process steps, FAQ, trust items
- js/app.js — shared header/footer, dynamic sections, catalog filters,
  FAQ accordion, WhatsApp/email quotation forms
- assets/ — logo and heritage photos
- images/ — product photos plus hero and heritage images
- nusavaniid-catalog.pdf — the original export catalog PDF

## Upload

Upload all files and folders to the hosting root (public_html / htdocs) and
keep the folder structure intact: css/, js/, assets/, images/ and
products/ must sit beside index.html. Any static host works.

## Notes

- The quotation form builds a WhatsApp message locally; nothing is stored or
  sent to a server until the visitor presses Send in WhatsApp. The email
  button opens the visitor's mail client.
- Contact details are in js/config.js. The live site printed two different
  emails: admin@nusavaniid.com in the contact rows and nusavaniid@gmail.com
  in config; both are kept in their original places.
- Google Fonts (DM Sans and Cormorant Garamond) load from the network; without internet
  the site falls back to system fonts.
- The map is a Google Maps iframe and needs internet to display.
- Dark mode: the site follows the system color scheme by default, has a toggle
  in the header, and remembers the choice in localStorage.