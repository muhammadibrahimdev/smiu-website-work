# SMIU Events Portal - Task File for Anas

> **HOW TO USE THIS FILE (read first):**
> 1. Open Claude and upload **this file** + the **project folder as a .zip** (the repo, already containing the skeleton).
> 2. Paste this message to Claude: *"Read this task file and the uploaded project. Do ONLY my tasks. Edit only the files I own. Give me the finished files so I can copy them into my project folder."*
> 3. Copy the files Claude gives you into your local repo folder (same paths), test by opening the HTML in Chrome, then commit and push to **your own branch** (see Git section).

## Instructions for Claude (the AI reading this)
You are helping **Anas**, one of 4 students building a **front-end only** group project: the **SMIU Events Portal** (Sindh Madressatul Islam University student events website).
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
## YOUR ROLE: Anas - Contact page + README + GitHub documentation + final QA
**Branch:** your own branch (e.g. `feature/contact-page`)

### Files you own
- `contact.html` (main content only, inside `<main>`)
- `js/contact.js`
- `README.md`
- The **CONTACT + TEAM** section of `css/style.css`
- Folder `images/team/` (optional team photos)

### Build `contact.html`
1. **Contact form** (name, email, subject, message), all labelled and required, with JS validation in `js/contact.js` (`novalidate`, `preventDefault` when invalid, Bootstrap `was-validated`, error feedback, and a **success alert** when valid; then reset form).
2. **Office info**: address, official email, phone, office hours - clearly marked as **sample information** (e.g. "Student Affairs Office, SMIU, Aiwan-e-Tijarat Road, Karachi"). Use Bootstrap Icons.
3. **Map**: embedded Google Maps iframe (SMIU Karachi) or a styled map placeholder. Make it responsive (`ratio ratio-16x9`).
4. **Meet the Team** section: **4 cards, one per member** - Saad, Ibrahim, Bashir, Anas. Each card has: **photograph** (placeholder `https://i.pravatar.cc/300?img=N` is fine, with alt text), **full name, roll number, GitHub username, project responsibility**. Use `[ROLL-NUMBER]` and `[github-username]` placeholders and tell the team to replace them. Responsibilities: Saad - Home page + shared design; Ibrahim - Events + Event Details; Bashir - Societies + Registration; Anas - Contact page + README + QA. (Ask the student for real names/roll numbers/usernames and use them if given.)

### Write `README.md` (professional but quick)
Sections required: Project title & description, Technologies used, Group members (names, roll numbers, GitHub usernames), Responsibilities, Website features, Folder structure, How to run, Screenshots (add placeholders like `![Home mobile](screenshots/home-mobile.png)` and `![Home desktop](screenshots/home-desktop.png)` + other pages), GitHub teamwork process (branches, commits, PRs, reviews), and a **Merge Conflict section** with 4 headings: *What caused the conflict? Which files were affected? How did the team resolve it? What did the team learn?* (leave clear fill-in text for the team to complete after the real conflict - the shared `css/style.css` is expected to conflict). Repo name format: `smiu-events-portal-groupname`; instructor **Hassan-Raza0** must be added as collaborator.

### Extra responsibility (final QA checklist)
All 6 pages open, nav links work, images load, search/filter work, forms validate, modals/accordion work, no horizontal scroll at 360/768/1200px, no console errors, every member has commits + PRs on GitHub. Take screenshots for the README.

### CSS to write (your section)
Contact card/form styling, team card with round photo + hover effect, map wrapper, info icons, responsive spacing.

---
## Git steps for Anas (do these after copying the files in)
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
## Finish checklist for Anas
- [ ] Only my own files/sections were changed
- [ ] Semantic HTML, alt text on all images, labels on all form fields
- [ ] Works at 360px / 768px / 1200px, no sideways scroll, no console errors
- [ ] Committed in small steps with good messages, pushed my branch, opened a PR, reviewed a teammate's PR
