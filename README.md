# Aqsa Imtiaz - Portfolio (HTML, CSS, JavaScript, Python, MySQL)

## Run
1. Install Python 3.9+ and MySQL.
2. `pip install -r requirements.txt`
3. Create tables: `mysql -u root -p < schema.sql`
4. (Optional) set `DB_USER`, `DB_PASS` environment variables.
5. `python app.py` then open http://127.0.0.1:5000

Projects are seeded into MySQL on first run. Contact messages are saved in the `messages` table.
The site still works if MySQL is off (projects load from app.py; the contact form shows a friendly error).

## Customise
- Project screenshots: put PNGs in `static/img/` (shareway.png, school.png, hostel.png, library.png).
- Edit text/skills in `templates/*.html`; edit projects in `app.py`.
- To reseed after editing projects: `DELETE FROM projects;` in MySQL, then reload.

## CV
The Download CV buttons serve `static/cv/Aqsa_Imtiaz_CV.pdf`. To use your own CV, replace that file (keep the same name).

## index.html
`index.html` (project root) is a standalone single-page version of the portfolio. Double-click it, or use VS Code Live Server, to view it without Python or MySQL. In this version the contact form opens Gmail instead of saving to MySQL.
The full multi-page version (with MySQL) runs with `python app.py`.

## v7 additions
- **ShareWay:** the project popup has an *Open on Google Play* button.
- **Live demo apps** (Expense Tracker, Weather) are in `static/demos/` and open inside the project popup.
- Dark / light theme switch in the navbar (remembers your choice, follows your device setting the first time).
- Language skills use colour-coded bars; layout adapts to phone, tablet, laptop and large screens (touch devices skip the mouse-only effects).
- Projects are synced automatically from `app.py` into MySQL when the site starts.

## v8: every project opens as a working app
- School, Hostel and Library systems run from one small engine (`static/demos/sys.js`): add, edit, delete, search, status actions, calculated columns and statistics, with sample data saved in the browser (use "Reset demo data" to restore).
- `static/demos/quiz.html` is a timed quiz app. Expense Tracker and Weather are in the same folder.
- Open `index.html` through a local server (`python app.py`, or VS Code Live Server) so the demo popups can load.
