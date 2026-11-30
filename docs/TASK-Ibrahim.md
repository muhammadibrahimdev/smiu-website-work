# SMIU Events Portal - Task File for Ibrahim

> **HOW TO USE THIS FILE (read first):**
> 1. Open Claude and upload **this file** + the **project folder as a .zip** (the repo, already containing the skeleton).
> 2. Paste this message to Claude: *"Read this task file and the uploaded project. Do ONLY my tasks. Edit only the files I own. Give me the finished files so I can copy them into my project folder."*
> 3. Copy the files Claude gives you into your local repo folder (same paths), test by opening the HTML in Chrome, then commit and push to **your own branch** (see Git section).

## Instructions for Claude (the AI reading this)
You are helping **Ibrahim**, one of 4 students building a **front-end only** group project: the **SMIU Events Portal** (Sindh Madressatul Islam University student events website).
Tech: **HTML5, CSS3, Bootstrap 5.3.3 (CDN), Bootstrap Icons, Vanilla JavaScript**. NO Next.js, NO React, NO backend, NO database, NO build step, NO frameworks other than Bootstrap. The site must open by double-clicking the HTML file.
The project is already scaffolded: all 6 HTML pages exist with the shared navbar/footer, `css/style.css` has `:root` variables and shared classes, `js/events-data.js` has the shared list of 10 events (`window.SMIU_EVENTS`).

### Hard rules
- Edit ONLY the files listed under "Files you own". Never touch another member's files/sections.
- Do NOT edit the navbar or footer (identical on all pages).
- Put your CSS ONLY inside your own labelled section at the bottom of `css/style.css`. Return that section as a snippet to paste in, don't rewrite the whole file. Use the existing `:root` variables (`--smiu-primary`, `--smiu-accent`, etc.) and existing classes (`.card-smiu`, `.btn-smiu`, `.btn-accent`, `.section-title`, `.section-padding`, `.page-header`).
- Use semantic HTML (`header, nav, main, section, article, footer`), proper heading order (one `h1` per page), meaningful ids/classes, descriptive `alt` on EVERY image, a `<label>` for EVERY form field.
- Minimum **15 meaningful custom CSS rules** are required across the whole project: write at least 5 good ones in your section (hover effects, shadows, transitions, responsive spacing). No unnecessary inline CSS.
- Images: use the Unsplash URLs (`https://images.unsplash.com/...?auto=format&fit=crop&w=800&q=60`) or images from `images/` folders. Team photos can use `https://i.pravatar.cc/300?img=N` placeholders.
- Responsive at 360px, 768px, 1200px with NO horizontal scrolling. No JavaScript console errors.
- Forms: validate with JavaScript (use Bootstrap's `was-validated` / `is-invalid` + `novalidate` on the form, `event.preventDefault()` when invalid), and show a Bootstrap success alert when valid. No real submission.
- Student must be able to explain the code, so add short helpful comments and keep the code simple.
- Output: give the COMPLETE final content of each file you own (so it can be copy-pasted), plus the CSS snippet.

### Required Bootstrap components in the whole project
Navbar, Carousel, Cards, Responsive grid, Badges, Accordion, Modal, Table, Alert, Forms, Buttons, Bootstrap Icons.

### Shared event data (already in `js/events-data.js`, keep consistent)
Each event: `id, title, category, date, time, venue, organizer, fee, image, desc`.
Categories: Technology, Sports, Cultural, Career, Workshop, Academic.
Events: 1 SMIU Tech Fest 2026 (Technology) | 2 Hackathon: Code for Karachi (Technology) | 3 Annual Sports Gala (Sports) | 4 Cultural Night (Cultural) | 5 Career Fair 2026 (Career) | 6 AI & Machine Learning Workshop (Workshop) | 7 Inter-Department Debate Competition (Academic) | 8 Photography Walk (Cultural) | 9 Entrepreneurship Summit (Career) | 10 Science & Innovation Expo (Academic).
The "View Details" button links to `event-details.html?id=N`.

---
## YOUR ROLE: Ibrahim - Events page + Event Details page
**Branch:** your own branch (e.g. `feature/events-page`)

### Files you own
- `events.html`, `event-details.html` (main content only, inside `<main>`)
- `js/events.js`
- `js/events-data.js` (shared data; if you change an event, tell the team)
- The **EVENTS + EVENT DETAILS** section of `css/style.css`

### Build `events.html`
1. Search input (search by **title**), category filter `<select>` (All + the 6 categories), both labelled.
2. Responsive grid of **at least 10 event cards** rendered with JavaScript from `window.SMIU_EVENTS`. Grid: `row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4` (mobile 1, tablet 2, desktop 4).
3. Every card: image, title, date, **category badge**, short description, **View Details** button -> `event-details.html?id=N`.
4. `js/events.js`: search + category filter must really work (filter on `input` and `change` events, combine both filters). When nothing matches, show a nice **"No events found"** message (Bootstrap alert or empty-state div).
5. **Bootstrap striped + hoverable table** (`table table-striped table-hover`, wrapped in `table-responsive`) showing the event schedule: Title, Date, Time, Venue, Category (also generated from the data).

### Build `event-details.html`
1. Read the id from the URL (`new URLSearchParams(location.search).get('id')`) in `events.js` and fill the page from `window.SMIU_EVENTS` so it is always **consistent with the card**. If id is missing/invalid, default to event 1 or show a message.
2. Large **event banner** (image + overlay + title), description, and details: **date, time, venue, organizer, registration fee**.
3. **Bootstrap accordion** with three items: **Event Schedule**, **Speakers**, **Participation Rules** (write realistic sample content).
4. **Register Now** button opening a **Bootstrap modal** with a registration form (full name, roll number, email, phone). Validate with JS; show a success alert/message inside the modal when valid, and show error feedback when invalid. Put this modal-form logic in `events.js` (not forms.js - that belongs to Bashir). The page loads `events-data.js` and `events.js` already.

### CSS to write (your section)
Event card hover/shadow/zoom image, category badge colours, filter bar styling, event banner with overlay, details info list, table styling. Make sure it doesn't scroll sideways at 360px.

---
## Git steps for Ibrahim (do these after copying the files in)
```
git checkout YOUR-BRANCH-NAME
git merge main              # get the latest skeleton first (do once at the start)
# ... copy files from Claude, test in Chrome ...
git add .
git commit -m "Add <short meaningful message about what you built>"
git push origin YOUR-BRANCH-NAME
```
Make **at least 3-4 meaningful commits** (e.g. "Add hero section and carousel", "Style event cards with hover effects", "Add form validation"). Do not use messages like "update" or "final". Then on GitHub: open a **Pull Request** to `main`, and **review a teammate's PR with a real comment**.
If you get a merge conflict in `css/style.css`: keep BOTH people's changes, delete only the `<<<<<<<`, `=======`, `>>>>>>>` marker lines, test, commit. (Tell Anas what happened so it goes in the README.)

---
## Finish checklist for Ibrahim
- [ ] Only my own files/sections were changed
- [ ] Semantic HTML, alt text on all images, labels on all form fields
- [ ] Works at 360px / 768px / 1200px, no sideways scroll, no console errors
- [ ] Committed in small steps with good messages, pushed my branch, opened a PR, reviewed a teammate's PR
