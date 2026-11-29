# Great Outdoors Landscaping website

Static site (HTML, CSS, a little JavaScript). No build step.

## Before you deploy
1. **Forms:** create a free form at https://formspree.io (set the email it should notify), copy its ID, and replace `YOUR_FORM_ID` in `index.html`, `offer.html`, `projects.html` and `about.html`.
2. **Fill placeholders:** search all files for `[` to find bracketed items (reviews, project photos, blog summaries, intro lines).
3. **Photos:** put images in `images/` and replace each `[PHOTO]` block with `<img src="images/your-photo.jpg" alt="describe it">`.

## Updating the live site (GitHub + Vercel)
- Your repo has the site inside a `go-landscaping-site` folder, and Vercel's Root Directory points there. Upload these files into that same folder (GitHub: open the folder > Add file > Upload files > commit). Vercel redeploys automatically.
- Open `index.html` first: after Vercel finishes, check the home page, the nav links, and both forms.

## Notes
- Scheduling: requests arrive by email and are not confirmed until you reply; the page says so. The date picker allows only Saturdays and Sundays within the next 3 weeks (winter hours). To change this when hours change, edit `script.js` and the "Winter hours" line in `offer.html`.
- No CCB number is shown. Add one to the About page and footer if you get one.
