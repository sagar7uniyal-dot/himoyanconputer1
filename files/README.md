# Himalayan Computer Institute website

Plain HTML, CSS and a little JavaScript. No build step, works on GitHub Pages.

## Files
```
index.html      Home (course cards)
about.html      About us
courses.html    Course details, duration, fees, syllabus
reviews.html    Student reviews (4.9 rating)
contact.html    Branches, phone numbers, enquiry form
css/style.css   All colours and layout (colours are at the top)
js/site.js      Phone numbers, branch addresses, menu, footer, WhatsApp
images/logo.png Your logo
```

## What to edit
| I want to change... | Edit this |
|---|---|
| Phone numbers, branch addresses, menu, footer courses | `js/site.js` (top of the file, `SITE`) |
| Fees, duration, syllabus of a course | `courses.html` (search for the course name) |
| Reviews and the 4.9 rating | `reviews.html` |
| Page title / Google description | the `<title>` and `<meta name="description">` at the top of each page |
| Colours | `css/style.css` (the `:root` block at the top) |

Yellow boxes on the website marked **[ADD HERE]** are placeholders for information
that was not in the brochure (the SAP course). Search `todo` in `courses.html` to find them.

## Publish on GitHub Pages
1. Create a new repository and upload all these files (keep the folders).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Enquiry form
GitHub Pages has no server, so the form opens WhatsApp with the enquiry filled in.
To receive enquiries by email instead, you can connect a free form service such as Formspree.

## Google visibility
After publishing, add your site in Google Search Console and request indexing.
Adding your institute to Google Business Profile (one listing per branch) helps most for "computer institute in Dehradun".
