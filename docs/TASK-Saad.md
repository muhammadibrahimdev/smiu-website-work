# SMIU Events Portal - Task File for Saad

> **HOW TO USE THIS FILE (read first):**
> 1. Open Claude and upload **this file** + the **project folder as a .zip** (the repo, already containing the skeleton).
> 2. Paste this message to Claude: *"Read this task file and the uploaded project. Do ONLY my tasks. Edit only the files I own. Give me the finished files so I can copy them into my project folder."*
> 3. Copy the files Claude gives you into your local repo folder (same paths), test by opening the HTML in Chrome, then commit and push to **your own branch** (see Git section).

## Instructions for Claude (the AI reading this)
You are helping **Saad**, one of 4 students building a **front-end only** group project: the **SMIU Events Portal** (Sindh Madressatul Islam University student events website).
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
## YOUR ROLE: Saad - Home page + shared design (Team Lead for shared files)
**Branch:** your own branch (e.g. `feature/homepage`)

### Files you own
- `index.html` (main content only, inside `<main>`)
- `js/main.js` (already has active-navbar-link code; add a stats counter animation)
- The **BASE, NAVBAR+FOOTER, and HOME PAGE** sections of `css/style.css`
- Navbar/footer HTML (already done; only change if truly broken, and then tell the team)

### Build `index.html` (replace the placeholder in `<main>`; keep the shared navbar/footer)
1. **Hero section**: full-width background image (Unsplash campus/students photo with dark overlay), heading "SMIU Events Portal", short description, call-to-action button **"Explore Events" linking to `events.html`**.
2. **Bootstrap carousel** with **at least 3 featured events** (use events 1, 4, 5 from the shared data: image, title, short text, "View Details" button to `event-details.html?id=N`). Include indicators and prev/next controls.
3. **Upcoming Events** section: **at least 4 event cards** (events 1-4, Bootstrap grid `col-12 col-md-6 col-lg-3`) with image, title, date, category badge, short description, View Details button.
4. **Why Join Our Events**: **at least 3 features** with Bootstrap Icons (e.g. `bi-people`, `bi-trophy`, `bi-lightbulb`).
5. **Statistics** section: Total Events (e.g. 50+), Active Societies (e.g. 12), Student Participants (e.g. 2500+). Use `data-target` attributes and animate counting up in `main.js` (careful: keep the navbar active-link code that is already there).
6. Add a page `<title>` and meta already exist; keep one `h1`.

### CSS to write (in YOUR sections of style.css)
Custom `.hero-section` (background image, overlay, min-height, centred text), hover effects for event cards/buttons, stats section styling, feature icon styling, carousel image height + caption styling, responsive spacing. Also improve navbar/footer styling if you wish.

### Extra responsibility
You also test the final merged site on mobile (360px), tablet (768px), desktop (1200px) and fix any shared CSS issues.

---
## Git steps for Saad (do these after copying the files in)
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
## Finish checklist for Saad
- [ ] Only my own files/sections were changed
- [ ] Semantic HTML, alt text on all images, labels on all form fields
- [ ] Works at 360px / 768px / 1200px, no sideways scroll, no console errors
- [ ] Committed in small steps with good messages, pushed my branch, opened a PR, reviewed a teammate's PR
