# Awan — Learning & Development Portfolio

A responsive, bilingual (English / Bahasa Indonesia), single-page portfolio built with plain HTML, CSS, and JavaScript. It is designed for static hosting on Netlify.

## 1. Project structure

```text
awan-ld-portfolio/
├── index.html
├── style.css
├── script.js
├── projects.js
├── README.md
└── assets/
    └── images/
        ├── profile-photo.jpg
        ├── profile-placeholder.svg
        ├── monitoring-dashboard.png
        ├── monitoring-workflow.png
        ├── onboarding-training.png
        ├── booking-system.png
        ├── graphic-design-module.png
        ├── bim-module.png
        └── project-placeholder.svg
```

## 2. Add or replace your photos

Put your image files inside `assets/images/`. The website expects these exact filenames:

| Filename | What to put there |
|---|---|
| `profile-photo.jpg` | Your professional portrait |
| `monitoring-dashboard.png` | Screenshot of the learning monitoring dashboard |
| `monitoring-workflow.png` | System architecture or monitoring workflow |
| `onboarding-training.png` | Photo from an onboarding/training session |
| `booking-system.png` | Screenshot of the Mini Training Center booking website |
| `graphic-design-module.png` | Cover or sample page from the Basic Graphic Design module |
| `bim-module.png` | Cover or sample page from the BIM module |

You can use JPG, PNG, or WebP, but if you use another extension, update the matching image path in `projects.js` or `index.html`.

**Important:** Keep the filenames unchanged if you want to replace images without editing the code. The included `*-placeholder.svg` files are visual references. If you have not added a real image yet, the website automatically falls back to the generic project placeholder. Add your actual image using the exact `.png` filename in the table.

### Screenshot privacy

Before publishing work-related screenshots, blur or remove participant names, phone numbers, email addresses, IDs, private operational data, and any other confidential information. Confirm that you are permitted to show the interface and screenshots in a public portfolio.

## 3. Update text and project information

Most project content is stored in `projects.js`.

- `portfolioContent.projects` contains project cards and their detail content.
- `portfolioContent.learningSamples` contains the learning module samples.
- `translations.en` and `translations.id` contain the interface labels and page copy in each language.

To add a project:
1. Open `projects.js`.
2. Copy one object inside the `projects` array.
3. Give it a unique `id`.
4. Update its `category`, title, short description, image path, role, challenge, solution, contribution, and other relevant fields.
5. Add the corresponding image inside `assets/images/`.
6. Save and refresh the page.

Supported project categories are `operations`, `technology`, and `training`.

## 4. Check before publishing

A few details should be verified before this portfolio goes public:

- Confirm the reporting period for the 2,200+ onboarding participants.
- Confirm the exact definition and calculation of the 95% assessment metric. The source PDF currently calls it assessment completion; do not rename it to pass rate unless the underlying data supports that.
- Confirm that 450+ represents cumulative participant records monitored.
- Confirm that six refers to field trainer dashboard users.
- Confirm that data synchronization is accurately described as updates reflected within seconds.
- Ensure the cross-functional stakeholder wording is accurate and does not imply a specific list of teams or divisions.
- Replace all placeholder images with approved portfolio materials.
- Check that your email and LinkedIn URL are current.

## 5. Preview locally

You can open `index.html` directly in a browser for a quick preview.

For a local development server, if Python is installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 6. Deploy to Netlify

### Option A — Manual deploy (quickest)
1. Extract the ZIP file.
2. Replace the placeholder images and review the content.
3. Open Netlify and sign in.
4. Choose **Add new site** / **Deploy manually** (the wording may vary).
5. Drag the complete `awan-ld-portfolio` folder into the deploy area, or drag the folder contents if Netlify requests the publish directory.
6. Netlify will provide a public preview URL.

### Option B — GitHub-connected deploy (recommended for future updates)
1. Create a new GitHub repository, for example `awan-ld-portfolio`.
2. Upload the complete project folder contents to the repository root.
3. In Netlify, choose **Add new site** → **Import an existing project**.
4. Connect GitHub and select the repository.
5. Leave the build command blank.
6. Set the publish directory to `.` (the repository root).
7. Deploy the site.

After this connection, pushing changes to the selected GitHub branch will trigger a new Netlify deployment automatically.

## 7. Updating the website later

For a normal content or image update:
1. Edit `projects.js` or replace the relevant file in `assets/images/`.
2. Save the changes.
3. If using GitHub-connected deployment, commit and push the changes.
4. Netlify will publish the updated version.

## 8. Technical notes

- No backend, database, build step, or package installation is required.
- The language switch is handled in the browser.
- Project details open in an accessible modal.
- The layout adapts for desktop, tablet, and mobile screens.
- Google Fonts are loaded online. If offline font loading is unavailable, the page falls back to system sans-serif fonts.
