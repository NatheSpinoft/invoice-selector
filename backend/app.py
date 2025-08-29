from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import sqlite3
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from io import BytesIO

app = Flask(__name__)
CORS(app)

DB_FILE = "invoice.db"

# -------------------- Database Setup --------------------
def init_db():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS companies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            address TEXT,
            city TEXT,
            state TEXT,
            postal TEXT,
            country TEXT
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# -------------------- Company Routes --------------------
@app.route("/companies", methods=["GET"])
def get_companies():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT * FROM companies ORDER BY id")
    rows = c.fetchall()
    conn.close()
    companies = [{
        "id": r[0],
        "name": r[1],
        "address": r[2],
        "city": r[3],
        "state": r[4],
        "postal": r[5],
        "country": r[6]
    } for r in rows]
    return jsonify(companies)

@app.route("/companies", methods=["POST"])
def save_company():
    data = request.json
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("""
        INSERT INTO companies (name, address, city, state, postal, country)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (data.get("name"), data.get("address"), data.get("city"),
          data.get("state"), data.get("postal"), data.get("country")))
    conn.commit()
    company_id = c.lastrowid
    conn.close()
    return jsonify({"id": company_id})

# -------------------- Invoice PDF Route --------------------
@app.route("/invoice", methods=["POST"])
def generate_invoice():
    data = request.json or {}
    items = data.get("items", [])
    tax_rate = data.get("tax_rate", 15)
    company_info = data.get("company", {})

    # PDF setup
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(595, 842))  # A4
    width, height = 595, 842
    margin = 50
    x = margin
    y = height - margin

    # Optional: Print company info at top
    c.setFont("Helvetica-Bold", 12)
    if company_info:
        c.drawString(x, y, company_info.get("name", ""))
        y -= 14
        addr_lines = [
            company_info.get("address", ""),
            f"{company_info.get('city','')}, {company_info.get('state','')} {company_info.get('postal','')}",
            company_info.get("country", "")
        ]
        for line in addr_lines:
            c.setFont("Helvetica", 10)
            c.drawString(x, y, line)
            y -= 12
        y -= 8  # extra spacing

    # Columns setup
    columns = [("Description", 250), ("Units", 50), ("Price", 70), ("Discount", 70), ("Line Total", 80)]
    col_x = [x]
    for _, w in columns:
        col_x.append(col_x[-1] + w)

    # Header row
    c.setFillColor(colors.black)
    c.setFont("Helvetica-Bold", 10)
    for i, (label, _) in enumerate(columns):
        c.drawString(col_x[i] + 2, y, label)
    y -= 14
    c.line(x, y, col_x[-1], y)

    # Rows
    c.setFont("Helvetica", 10)
    for it in items + [{}] * (20 - len(items)):
        if y < margin + 120:  # new page safeguard
            c.showPage()
            y = height - margin

        desc = it.get("description", "") if isinstance(it, dict) else ""
        units = it.get("units", "") if isinstance(it, dict) else ""
        price = it.get("price", "") if isinstance(it, dict) else ""
        disc = it.get("discount_pct", "") if isinstance(it, dict) else ""
        ltot = (float(units) * float(price) * (1 - float(disc)/100)) if desc else 0

        c.drawString(col_x[0] + 2, y, str(desc))
        c.drawRightString(col_x[1] - 4, y, f"{units}")
        c.drawRightString(col_x[2] - 4, y, f"{price}")
        c.drawRightString(col_x[3] - 4, y, f"{disc}")
        c.drawRightString(col_x[4] - 8, y, f"{ltot:.2f}")
        y -= 14

    # Totals block
    subtotal = sum((float(it.get("units",0))*float(it.get("price",0))*(1 - float(it.get("discount_pct",0))/100)) for it in items)
    tax_amount = subtotal * (tax_rate / 100)
    grand_total = subtotal + tax_amount

    y -= 8
    c.line(col_x[3], y, col_x[4], y)
    y -= 14

    c.setFont("Helvetica", 10)
    c.drawRightString(col_x[3] - 8, y, f"Tax {tax_rate:.0f}%")
    c.drawRightString(col_x[4] - 8, y, f"{tax_amount:.2f}")
    y -= 14

    c.setFont("Helvetica-Bold", 11)
    c.drawRightString(col_x[3] - 8, y, "Total")
    c.drawRightString(col_x[4] - 8, y, f"{grand_total:.2f}")

    c.showPage()
    c.save()
    buf.seek(0)

    return send_file(
        buf,
        mimetype="application/pdf",
        as_attachment=True,
        download_name="invoice.pdf",
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
