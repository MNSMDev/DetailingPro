# Detailing Pro

Open this project folder in VS Code. With Node.js 24 or newer installed, run `npm start` and open http://localhost:3000. No package installation is needed.

## Editing your site

- **Contact, services and prices** — edit `public/business.js`. Set a service's price to a number, such as 500, to display Rs 500. Copy a service entry to add another card.
- **Social pages** — paste the full Facebook and TikTok URLs in the matching fields.
- **Map** — set the street address and both numeric coordinates in `location`. The map will centre on your studio and the directions link will appear.
- **Gallery** — put photos or videos inside `public/assets` and add entries in `work`.
- **Feedback** — the home page shows the latest three submissions. The form records a display name, a rating and a comment. Existing customer quotes shared with permission can also go in `reviews`.
- **Design** — edit `public/style.css`. Page layouts are in `public/app.js`.

## Hosting

GitHub stores the code. GitHub Pages serves static files only. Live feedback needs a server with a persistent database. Running locally stores feedback in `data/reviews.sqlite`, which Git ignores. The private hosted version uses a separate database. Local submissions and Git pushes do not update that deployment.

## Moving from the earlier website

Replace the earlier website files on your working branch with this project structure. Keep your repository’s .git directory. The editable website is now inside public/.
