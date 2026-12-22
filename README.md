# TKO Suites – Homepage redesign

The new tkosuites.com homepage, built from the approved Figma design (desktop and mobile).

Open `index.html` in a browser to view it. No build step is needed.

## What's included
- **Hero carousel**: four TKO Suites buildings that fade every 5 seconds, with clickable dots. On phones the photo sits on top and fades into the headline.
- **New navigation**: Locations dropdown (every state and city), Private offices, Virtual offices, Meeting rooms, Enterprise, Contact, Log in and Book a space. Below 1200px wide it collapses into a full-screen menu.
- **Footer** with all locations, Company links (including Blog) and Help links.
- Every link points to the matching page on the live site, www.tkosuites.com.

## Using the new header and footer on other pages
The header and footer are marked in `index.html` with `SITE HEADER` and `SITE FOOTER` comments. To use them on another page, copy those two blocks into the page and include `css/site.css` and `js/site.js`, plus the Google Fonts link from the `<head>`.

## Files
- `index.html` – the page
- `css/site.css` – styles (desktop, tablet and phone)
- `js/site.js` – carousel, Locations dropdown, mobile menu and search
- `images/` – hero photos, meeting room photo, logos
