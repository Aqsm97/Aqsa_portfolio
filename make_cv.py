from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm
H=colors.HexColor("#0f766e")
n=ParagraphStyle("n",fontName="Helvetica-Bold",fontSize=26,textColor=colors.HexColor("#0b1220"),leading=30)
t=ParagraphStyle("t",fontName="Helvetica",fontSize=12,textColor=H,spaceAfter=4)
c=ParagraphStyle("c",fontName="Helvetica",fontSize=9.5,textColor=colors.HexColor("#444"),leading=14)
h=ParagraphStyle("h",fontName="Helvetica-Bold",fontSize=12,textColor=H,spaceBefore=14,spaceAfter=3)
b=ParagraphStyle("b",fontName="Helvetica",fontSize=10,leading=15,textColor=colors.HexColor("#222"))
li=ParagraphStyle("l",parent=b,leftIndent=12,bulletIndent=2)
def sec(x): return [Paragraph(x,h),HRFlowable(width="100%",thickness=.8,color=H,spaceAfter=5)]
s=[Paragraph("Aqsa Imtiaz",n),Paragraph("Computer Science Student | Web &amp; Mobile Developer",t),
Paragraph("Email: aqsa.imtiyaz976@gmail.com &nbsp;|&nbsp; WhatsApp: +92 304 5856573<br/>LinkedIn: linkedin.com/in/aqsa-imtiaz-14672b451",c)]
s+=sec("PROFILE")+[Paragraph("Computer Science student at the University of Sargodha with hands-on experience building database-driven web systems and mobile apps. Skilled in HTML, CSS, JavaScript, Python and MySQL, with a focus on clean code and practical, user-friendly solutions.",b)]
s+=sec("EDUCATION")+[Paragraph("<b>Bachelor of Computer Science</b> - University of Sargodha, Pakistan",b)]
s+=sec("TECHNICAL SKILLS")+[Paragraph("<b>Languages:</b> HTML, CSS, JavaScript, Python, SQL (MySQL)",b),Paragraph("<b>Frameworks / Tools:</b> Responsive Design, Git &amp; GitHub",b),Paragraph("<b>Other:</b> Database Design, Mobile App Development, Problem Solving, Team Work",b)]
s+=sec("PROJECTS")
for a,d in [("ShareWay Carpool App","Carpooling app to share rides and split costs; published on Google Play."),
("School Management System","Manages students, teachers, attendance, results and fees."),
("Hostel Management System","Room allocation, residents, payments and complaints management."),
("Library Management System","Books, members, issue and return with automatic fines.")]:
    s.append(Paragraph(f"<b>{a}</b> - {d}",li,bulletText="\u2022"))
SimpleDocTemplate("static/cv/Aqsa_Imtiaz_CV.pdf",pagesize=A4,leftMargin=20*mm,rightMargin=20*mm,topMargin=18*mm,bottomMargin=15*mm,title="Aqsa Imtiaz - CV",author="Aqsa Imtiaz").build(s)
