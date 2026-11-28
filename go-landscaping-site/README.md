# Great Outdoors Landscaping website

Static site (HTML, CSS, a little JavaScript). No build step.

## Before you deploy
1. **Forms:** create a free form at https://formspree.io, copy its ID, and replace `YOUR_FORM_ID` in `index.html`, `offer.html`, `projects.html` and `about.html` (search for `YOUR_FORM_ID`). Submissions are emailed to you.
2. **Fill placeholders:** search all files for `[` to find bracketed items (package details, reviews, story, `[CCB #]`, guarantees, social links, photos).
3. **Photos:** put images in `images/` and replace each `[PHOTO]` block with `<img src="images/your-photo.jpg" alt="describe it">`.

## Deploy
1. Create a GitHub repo, then in this folder run:
   `git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin <your-repo-url> && git push -u origin main`
2. In Vercel: Add New > Project > import the repo > Framework Preset "Other" > Deploy. Leave build command and output directory empty.
3. Add your domain under Project > Settings > Domains.

## Notes
- Maintenance requests arrive by email. Requests are not confirmed until you reply; the page says so.
- To offer live booking later, embed a Google Calendar appointment page or a booking tool in `offer.html`.
