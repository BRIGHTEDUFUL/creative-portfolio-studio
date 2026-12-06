"""Generate a self-contained, text-readable CV from portfolio JSON on stdin."""
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/assets/documents/bright-eduful-cv.pdf"
DATA = json.load(sys.stdin)
PROFILE = DATA["PROFILE"]

# Embedded Unicode fonts keep the downloaded document portable.
import subprocess

for name, query in [("CVRegular", "DejaVu Sans"), ("CVBold", "DejaVu Sans:bold")]:
    font = subprocess.check_output(["fc-match", "-f", "%{file}", query], text=True).strip()
    pdfmetrics.registerFont(TTFont(name, font))
pdfmetrics.registerFontFamily("CVRegular", normal="CVRegular", bold="CVBold")

# Restrained print equivalents of the portfolio's foreground and burnt-orange accent.
INK = colors.HexColor("#202222")
MUTED = colors.HexColor("#515656")
ACCENT = colors.HexColor("#9B421E")
RULE = colors.HexColor("#D9DDDC")
STYLES = {
    "name": ParagraphStyle("name", fontName="CVBold", fontSize=25, leading=30, textColor=INK),
    "role": ParagraphStyle("role", fontName="CVBold", fontSize=11, leading=16, textColor=ACCENT, spaceAfter=7),
    "contact": ParagraphStyle("contact", fontName="CVRegular", fontSize=9, leading=14, textColor=MUTED),
    "section": ParagraphStyle("section", fontName="CVBold", fontSize=11, leading=16, textColor=ACCENT, spaceBefore=16, spaceAfter=7, keepWithNext=True),
    "heading": ParagraphStyle("heading", fontName="CVBold", fontSize=10.5, leading=15, textColor=INK, spaceBefore=7, spaceAfter=3, keepWithNext=True),
    "body": ParagraphStyle("body", fontName="CVRegular", fontSize=10, leading=15, textColor=INK, alignment=TA_LEFT, spaceAfter=5),
    "meta": ParagraphStyle("meta", fontName="CVRegular", fontSize=9, leading=13, textColor=MUTED, spaceAfter=4, keepWithNext=True),
    "bullet": ParagraphStyle("bullet", fontName="CVRegular", fontSize=10, leading=15, textColor=INK, leftIndent=10, firstLineIndent=-10, spaceAfter=4),
}
STORY = []


def p(text, style="body"):
    return Paragraph(text, STYLES[style])


def section(title):
    STORY.append(p(escape(title.upper()), "section"))


def bullet(text):
    return p("• " + escape(text), "bullet")


def footer(canvas, document):
    canvas.saveState()
    width, _ = A4
    canvas.setStrokeColor(RULE)
    canvas.line(43, 41, width - 43, 41)
    canvas.setFillColor(MUTED)
    canvas.setFont("CVRegular", 8)
    canvas.drawString(43, 27, PROFILE["name"] + " | Curriculum Vitae")
    canvas.drawRightString(width - 43, 27, str(document.page))
    canvas.restoreState()


STORY.extend([
    p(escape(PROFILE["name"]), "name"),
    p("Cybersecurity Expert | Co-Founder, Synthxos", "role"),
    p(escape(PROFILE["location"]) + " | " + escape(PROFILE["phone"]) + " | "
      + f'<link href="mailto:{PROFILE["email"]}">{escape(PROFILE["email"])}</link>', "contact"),
    p(f'<link href="{PROFILE["linkedin"]}">linkedin.com/in/brighteduful</link> | '
      + f'<link href="{PROFILE["github"]}">github.com/BRIGHTEDUFUL</link> | '
      + f'<link href="{PROFILE["synthxosUrl"]}">synthxos.com</link>', "contact"),
])
section("Professional summary")
STORY.append(p("Cybersecurity expert and BSc Cybersecurity student with hands-on project experience in vulnerability scanning, threat hunting, and security training platforms. Co-founder of Synthxos, contributing to security-first digital product engineering. Completed a security and networking internship at Ghana Air Force Headquarters and developed an entire Capture The Flag system independently for an ACS university project at GCTU."))
section("Technical skills")
STORY.extend([
    p("<b>Security:</b> Threat analysis, vulnerability management, incident response, penetration testing, network defense, identity and access management."),
    p("<b>Tools &amp; technologies:</b> Python, Nmap, Splunk, ELK Stack, Kali Linux, OSINT, Azure fundamentals, log and network traffic analysis."),
])
section("Professional experience")
STORY.append(KeepTogether([
    p("Co-Founder | Synthxos", "heading"), p("Present", "meta"),
    bullet("Lead product vision, security-first architecture, and strategic growth."),
    bullet("Drive end-to-end digital product engineering, aligning user experience with reliability and a strong security posture."),
]))
STORY.append(KeepTogether([
    p("Security &amp; Network Intern | Ghana Air Force Headquarters", "heading"),
    bullet("Completed an internship focused on security and networking in a security-sensitive environment."),
]))
section("Selected cybersecurity projects")
PROJECT_BULLETS = [
    ["Independently developed the entire Capture The Flag system for ACS, a telecommunications company, as a GCTU university project.",
     "Built the platform, challenges, and supporting system from the ground up."],
    ["Built an automated Python and Nmap scanner to identify open ports, service exposures, and network misconfigurations."],
    ["Built a Splunk and ELK Stack pipeline to ingest telemetry, correlate anomalies, and investigate suspicious network activity."],
]
for project, bullets in zip(DATA["PROJECTS"], PROJECT_BULLETS):
    STORY.append(KeepTogether([p(escape(project["title"]), "heading")]
                             + [bullet(text) for text in bullets]))

STORY.append(PageBreak())
STORY.append(p("Bright Eduful", "name"))
STORY.append(p("Education, credentials & professional development", "role"))
section("Education")
education = PROFILE["education"]
STORY.extend([
    p(escape(education["degree"]) + " — In progress", "heading"),
    p(escape(education["school"]) + " | " + escape(education["period"]), "meta"),
    p("Focus areas: " + escape(", ".join(education["focus"])) + "."),
])
section("Certifications & credentials")
for cert in DATA["CERTIFICATIONS"]:
    details = cert["issuer"]
    # Preserve supplied validity dates without inventing certificate dates.
    if cert["issuer"] == "Fortinet":
        details += " | " + cert["date"] + " | Credential ID: " + cert["credentialId"]
    STORY.append(KeepTogether([p(escape(cert["title"]), "heading"), p(escape(details), "meta")]))
section("Professional training")
STORY.append(p("Training engagements below are professional development, not employment.", "meta"))
for experience in DATA["EXPERIENCES"]:
    if experience["kind"] != "training":
        continue
    STORY.append(KeepTogether([
        p(escape(experience["role"]) + " | " + escape(experience["company"]), "heading"),
        p(escape(experience["period"]), "meta"),
    ] + [bullet(text) for text in experience["highlights"]]))

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
document = SimpleDocTemplate(
    str(OUTPUT), pagesize=A4, rightMargin=43, leftMargin=43,
    topMargin=37, bottomMargin=56, title="Bright Eduful — Cybersecurity CV",
    author=PROFILE["name"], subject="Cybersecurity, network defense, security engineering and professional experience",
)
document.build(STORY, onFirstPage=footer, onLaterPages=footer)
print("Generated " + str(OUTPUT.relative_to(ROOT)))