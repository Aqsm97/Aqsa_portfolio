"""Aqsa Imtiaz portfolio - Python + MySQL. Works without MySQL too (uses built-in project list)."""
import os
from flask import Flask, render_template, request, jsonify, send_from_directory
try:
    import mysql.connector
except ImportError:
    mysql = None

app = Flask(__name__)
DB = dict(host=os.getenv("DB_HOST", "localhost"), user=os.getenv("DB_USER", "root"),
          password=os.getenv("DB_PASS", ""), database=os.getenv("DB_NAME", "portfolio_db"))

PROJECTS = [
 dict(title="ShareWay Carpool App", category="Mobile · Live on Play Store", icon="🚗",
  summary="Carpooling app to share rides and split costs.",
  details="A published carpooling app connecting drivers and passengers travelling the same route, saving money and reducing traffic. It is live on Google Play, so you can install it right now.",
  features="Post and find rides,Ride requests and approvals,Driver and passenger profiles,Published on Google Play",
  tech="Mobile App, Firebase", link="https://play.google.com/store/apps/details?id=com.shareway.carpool", image="static/img/shareway.png"),
 dict(title="School Management System", category="Web · Live system", icon="🏫",
  summary="Students, teachers, attendance, results and fees. Fully working.",
  details="A complete school administration system. Manage students and teachers, mark daily attendance, record exam results with automatic grades and track monthly fees. This is the web demo version: it opens here with sample data, and everything you add, edit or delete is saved in your browser.",
  features="Student and teacher records,Daily attendance,Results with automatic grades,Fee tracking with Mark paid,Search, edit and delete everywhere",
  tech="HTML, CSS, JavaScript (demo) · Python, MySQL (full system)", link="static/demos/school.html", image=""),
 dict(title="Hostel Management System", category="Web · Live system", icon="🏨",
  summary="Rooms, residents, payments and complaints. Fully working.",
  details="Helps hostel staff manage rooms, residents, monthly payments and complaints. It checks room capacity, so a full room cannot take another resident. This web demo opens here with sample data saved in your browser.",
  features="Room allocation with capacity check,Resident records,Monthly payments and dues,Complaint tracking with Resolve,Occupancy statistics",
  tech="HTML, CSS, JavaScript (demo) · Python, MySQL (full system)", link="static/demos/hostel.html", image=""),
 dict(title="Library Management System", category="Web · Live system", icon="📚",
  summary="Books, members, issue and return with automatic fines.",
  details="Manage a library: add books and members, issue and return books, and see availability update instantly. Late returns get an automatic fine of Rs 10 per day, and a book with no copies left cannot be issued.",
  features="Books and members,Issue and return books,Automatic late fines,Stock check on every issue,Overdue and fine statistics",
  tech="HTML, CSS, JavaScript, localStorage", link="static/demos/library.html", image=""),
 dict(title="Quiz App", category="Web · Live demo", icon="🧠",
  summary="Timed programming quiz with scores and review.",
  details="A timed quiz on Python, HTML and CSS, JavaScript and MySQL. Each question has a 20 second timer, correct and wrong answers are highlighted, and at the end you see your score and the questions you missed. Your best score per topic is saved.",
  features="4 topics, 6 questions each,20 second timer per question,Instant correct and wrong feedback,Score, review and best score",
  tech="HTML, CSS, JavaScript, localStorage", link="static/demos/quiz.html", image=""),
 dict(title="Expense Tracker", category="Web · Live demo", icon="💰",
  summary="Track income and spending with a live balance.",
  details="A small finance app that records income and expenses, shows the balance and breaks spending down by category.",
  features="Add income and expenses,Live balance and totals,Spending by category,Saved in your browser",
  tech="HTML, CSS, JavaScript, localStorage", link="static/demos/expenses.html", image=""),
 dict(title="Weather App", category="Web · Live demo", icon="🌤️",
  summary="Live weather and 5-day forecast for any city.",
  details="Search any city in the world and see the current temperature, humidity, wind and a 5-day forecast from the free Open-Meteo API.",
  features="Search any city,Live temperature, humidity and wind,5-day forecast,Free API, no key needed",
  tech="HTML, CSS, JavaScript, REST API (fetch)", link="static/demos/weather.html", image=""),
]

def conn():
    return mysql.connector.connect(**DB)

def get_projects():
    try:
        c = conn(); cur = c.cursor(dictionary=True)
        cur.execute("SELECT title, link, summary, details FROM projects ORDER BY id")
        have = [(r["title"], r["link"], r["summary"], r["details"]) for r in cur.fetchall()]
        want = [(p["title"], p["link"], p["summary"], p["details"]) for p in PROJECTS]
        if have != want:  # keep MySQL in sync with the list above
            cur.execute("DELETE FROM projects")
            for p in PROJECTS:
                cur.execute("INSERT INTO projects (title,category,icon,summary,details,features,tech,link,image) "
                            "VALUES (%(title)s,%(category)s,%(icon)s,%(summary)s,%(details)s,%(features)s,%(tech)s,%(link)s,%(image)s)", p)
            c.commit()
        cur.execute("SELECT * FROM projects ORDER BY id"); rows = cur.fetchall(); c.close()
        return rows
    except Exception:
        return PROJECTS

@app.route("/")
def home():
    return render_template("home.html", page="home", projects=get_projects())

@app.route("/about")
def about():
    return render_template("about.html", page="about")

@app.route("/skills")
def skills():
    return render_template("skills.html", page="skills")

@app.route("/projects")
def projects():
    return render_template("projects.html", page="projects", projects=get_projects())

@app.route("/contact")
def contact_page():
    return render_template("contact.html", page="contact")

@app.route("/download-cv")
def download_cv():
    return send_from_directory(os.path.join(app.root_path, "static", "cv"), "Aqsa_Imtiaz_CV.pdf", as_attachment=True)

@app.route("/api/contact", methods=["POST"])
def contact_api():
    d = request.get_json(force=True)
    name, email, msg = (d.get(k, "").strip() for k in ("name", "email", "message"))
    if not (name and "@" in email and msg):
        return jsonify(ok=False, error="Please fill in all fields with a valid email."), 400
    try:
        c = conn(); cur = c.cursor()
        cur.execute("INSERT INTO messages (name,email,message) VALUES (%s,%s,%s)", (name, email, msg))
        c.commit(); c.close()
    except Exception:
        return jsonify(ok=False, error="Could not save right now. Please email me directly."), 500
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(debug=True)
