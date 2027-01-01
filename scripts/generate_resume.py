import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_RIGHT, TA_CENTER
import pypdf

def generate_pdf(output_path):
    # Standard Letter: 8.5 x 11 inches = 612 x 792 points
    # Printable area: 556pt width, 744pt height with 28pt left/right, 24pt top/bottom
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=28,
        rightMargin=28,
        topMargin=24,
        bottomMargin=24,
        title="Nicholas Borrello — Resume",
        author="Nicholas Borrello",
        subject="AI & Software Engineer Resume",
        creator="ReportLab PDF Engine"
    )

    styles = getSampleStyleSheet()

    # NieR / Field Terminal Design Tokens (from DESIGN.md)
    INK_DARKER = colors.HexColor("#2c2a28")      # Primary ink (nier-darker)
    INK_DARK = colors.HexColor("#4b4845")        # Secondary ink (nier-dark)
    ACCENT_RED = colors.HexColor("#8c3a2c")      # Muted machine-red accent
    LINE_DARK = colors.HexColor("#3a3836")       # Heavy header bottom rule
    RULE_LIGHT = colors.HexColor("#cfc9b0")      # Fine hairline border (nier-beige-dim)

    # Typography styles - Smallest font is strictly 10.0pt minimum
    name_style = ParagraphStyle(
        'NierName',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=21,
        leading=23.5,
        alignment=TA_LEFT,
        textColor=INK_DARKER,
    )

    title_style = ParagraphStyle(
        'NierTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=13,
        alignment=TA_LEFT,
        textColor=ACCENT_RED,
    )

    contact_style = ParagraphStyle(
        'NierContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=12,
        alignment=TA_LEFT,
        textColor=INK_DARK,
    )

    section_label_style = ParagraphStyle(
        'NierSectionLabel',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.25,
        leading=12,
        textColor=INK_DARKER,
    )

    item_title_style = ParagraphStyle(
        'NierItemTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=12,
        textColor=INK_DARKER,
    )

    item_subtitle_style = ParagraphStyle(
        'NierItemSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=12,
        textColor=INK_DARK,
        alignment=TA_RIGHT,
    )

    bullet_style = ParagraphStyle(
        'NierBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.75,
        leading=12.5,
        textColor=INK_DARKER,
        leftIndent=9,
        firstLineIndent=-9,
    )

    bullet_plain_style = ParagraphStyle(
        'NierPlain',
        parent=bullet_style,
        leftIndent=-6,  # line up with the tables, which ignore the frame's padding
        rightIndent=-6,
        firstLineIndent=0,
    )

    story = []

    # --- HEADER ---
    contact_l1 = (
        'Durham, NC &nbsp;&bull;&nbsp; (508) 617-1586 &nbsp;&bull;&nbsp; '
        '<a href="mailto:nvborrello@gmail.com" color="#4b4845">nvborrello@gmail.com</a>'
    )
    contact_l2 = (
        '<a href="https://github.com/nickborrello" color="#4b4845">github.com/nickborrello</a> &nbsp;&bull;&nbsp; '
        '<a href="https://www.linkedin.com/in/nicholasborrello" color="#4b4845">linkedin.com/in/nicholasborrello</a> &nbsp;&bull;&nbsp; '
        '<a href="https://nickborrello.github.io" color="#4b4845">nickborrello.github.io</a>'
    )

    header_content = [
        [Paragraph("NICHOLAS BORRELLO", name_style)],
        [Paragraph("AI &amp; Software Engineer &mdash; Agentic Systems &amp; LLM Applications", title_style)],
        [Paragraph(f'{contact_l1}<br/>{contact_l2}', contact_style)]
    ]
    header_table = Table(header_content, colWidths=[556])
    header_table.setStyle(TableStyle([
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,0), 1),
        ('BOTTOMPADDING', (0,1), (-1,1), 2),
        ('BOTTOMPADDING', (0,2), (-1,2), 3),
        ('LINEBELOW', (0,2), (-1,2), 1.5, LINE_DARK),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 6))

    def make_section_header(title):
        header_table = Table(
            [[Paragraph(title.upper(), section_label_style)]],
            colWidths=[556],
            rowHeights=[13]
        )
        header_table.setStyle(TableStyle([
            ('BOTTOMPADDING', (0, 0), (-1, -1), 1),
            ('TOPPADDING', (0, 0), (-1, -1), 0),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 0),
            ('LINEBELOW', (0, 0), (-1, -1), 0.75, RULE_LIGHT),
        ]))
        return header_table

    # Bullet marker. Helvetica has no diamond glyph, so that one printed as a box.
    BULLET = '<font color="#8c3a2c">&bull;</font>&nbsp;&nbsp;'

    # --- SUMMARY ---
    story.append(Paragraph(
        "AI and software engineer with an M.S. in Computer Science who builds LLM agents and the full-stack products around them. "
        "Focused on grounded output, evaluation, and human review, using TypeScript, Python, and PostgreSQL.",
        bullet_plain_style))
    story.append(Spacer(1, 6))

    # --- 1. SKILLS ---
    story.append(make_section_header("Skills"))
    story.append(Spacer(1, 4))
    for label, skills in [
        ("AI &amp; LLMs", "LLM agents, tool calling, MCP (Model Context Protocol), structured outputs, LLM evaluation, model routing, OCR"),
        ("AI development tools", "Claude Code, OpenCode, custom agent skills, AGENTS.md project rules"),
        ("Languages &amp; ML", "TypeScript, Python, SQL, Java, PyTorch, Transformers, computer vision"),
        ("Full stack", "React, Next.js, Node.js, Bun, Hono, PostgreSQL, Supabase, SQLite, Zod, Vercel AI SDK"),
        ("Cloud &amp; infrastructure", "AWS (CDK, serverless), Azure, Azure DevOps, Docker, GitHub Actions, Playwright, Linux"),
    ]:
        story.append(Paragraph(f"<b>{label}:</b> {skills}", bullet_plain_style))
        story.append(Spacer(1, 2))
    story.append(Spacer(1, 6))

    # --- 2. EXPERIENCE ---
    story.append(make_section_header("Experience"))
    story.append(Spacer(1, 4))

    # Bay State Pet & Garden
    job1_header = Table([
        [
            Paragraph("<b>Bay State Pet &amp; Garden</b> &mdash; <i>AI &amp; Software Engineer</i>", item_title_style),
            Paragraph("Taunton, MA (Remote) &nbsp;|&nbsp; Jul 2024 &ndash; Present", item_subtitle_style)
        ]
    ], colWidths=[300, 256])
    job1_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(job1_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Building Catalog Studio (Next.js, TypeScript, Supabase), which takes new products from a register export through AI research and human review to a store-ready import file.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Develop with Claude Code day to day, using written project rules, custom skills, and automated test gates to check agent-written code before it merges.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Wrote agent workflows that research products, classify them, and check their images, tying facts to source pages and leaving uncertain results for a person to settle.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Built a PostgreSQL-backed job worker that validates each listing again before approval, using leases, retries, and checkpoints so interrupted work can resume safely.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Previously built an AI pipeline for vendor PDFs, images, and spreadsheets with OCR, 25 bounded agent tools, and model routing and fallback, testing changes against verified datasets before rollout.', bullet_style))
    story.append(Spacer(1, 6))

    # Allegro MicroSystems
    job2_header = Table([
        [
            Paragraph("<b>Allegro MicroSystems</b> &mdash; <i>Process Engineering Intern</i>", item_title_style),
            Paragraph("Manchester, NH &nbsp;|&nbsp; Jun 2023 &ndash; Aug 2023", item_subtitle_style)
        ]
    ], colWidths=[290, 266])
    job2_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(job2_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Built test and deployment services with Python, Java, and Docker to standardize driver updates across equipment.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Maintained Azure CI/CD pipelines that built drivers and deployed them to test equipment, replacing manual deployment, along with Node.js automation utilities.', bullet_style))
    story.append(Spacer(1, 6))

    # --- 3. SELECTED PROJECTS ---
    story.append(make_section_header("Selected Projects"))
    story.append(Spacer(1, 4))

    # 1. Laplo (Nov 2026)
    proj1_header = Table([
        [
            Paragraph('<b>Laplo</b> (<a href="https://laplo.app" color="#4b4845">laplo.app</a>) &mdash; <i>AI Resume Workspace</i>', item_title_style),
            Paragraph("Nov 2026 &ndash; Present &nbsp;|&nbsp; Next.js, TypeScript, Vercel AI SDK, Supabase", item_subtitle_style)
        ]
    ], colWidths=[260, 296])
    proj1_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(proj1_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Built a workspace that tailors a separate resume copy to each job posting, showing every AI edit as a diff the user accepts or rejects before exporting a PDF.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f"{BULLET}Added server-side grounding checks that drop edits introducing numbers or technologies the user's material doesn't support, plus usage metering that doesn't charge for failed AI requests.", bullet_style))
    story.append(Spacer(1, 6))

    # 2. ShopSite MCP Server (Jan 2026)
    proj2_header = Table([
        [
            Paragraph("<b>ShopSite MCP Server</b> &mdash; <i>E-Commerce Tool Integration</i>", item_title_style),
            Paragraph("Jan 2026 &nbsp;|&nbsp; TypeScript, Model Context Protocol, Zod, Node.js", item_subtitle_style)
        ]
    ], colWidths=[270, 286])
    proj2_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(proj2_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Built an MCP server that lets AI agents retrieve orders, search products, and manage inventory in ShopSite.', bullet_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Wrapped XML/CGI requests, HMAC-SHA1 authentication, and legacy response formats behind typed, validated tools designed for safe LLM use.', bullet_style))
    story.append(Spacer(1, 6))

    # 3. ASL Gesture Recognition (Jan 2025 - May 2025)
    proj3_header = Table([
        [
            Paragraph("<b>American Sign Language Gesture Recognition</b>", item_title_style),
            Paragraph("Jan 2025 &ndash; May 2025 &nbsp;|&nbsp; Python, PyTorch, ResNet34, MediaPipe", item_subtitle_style)
        ]
    ], colWidths=[240, 316])
    proj3_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(proj3_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Trained PyTorch CNN and Transformer models to recognize 100+ gestures from MediaPipe landmark sequences.', bullet_style))
    story.append(Spacer(1, 6))

    # 4. Axol Auction (Nov 2024)
    proj5_header = Table([
        [
            Paragraph("<b>Axol Auction</b> &mdash; <i>Serverless Auction Site</i>", item_title_style),
            Paragraph("Nov 2024 &nbsp;|&nbsp; AWS CDK, TypeScript, React, Node.js", item_subtitle_style)
        ]
    ], colWidths=[240, 316])
    proj5_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(proj5_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Built login and role-based access control for a team auction site on AWS, limiting users to their own listings.', bullet_style))
    story.append(Spacer(1, 6))

    # 5. NEVI Search Tool (Aug 2022 - Dec 2022)
    proj4_header = Table([
        [
            Paragraph("<b>NEVI Search Tool</b> &mdash; <i>Policy Document Intelligence</i>", item_title_style),
            Paragraph("Aug 2022 &ndash; Dec 2022 &nbsp;|&nbsp; Python, spaCy, PyMuPDF, PyQt6", item_subtitle_style)
        ]
    ], colWidths=[270, 286])
    proj4_header.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(proj4_header)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f'{BULLET}Built keyword, fuzzy, and term-group search to help analysts find policy evidence in long state plans.', bullet_style))
    story.append(Spacer(1, 6))

    # --- 4. EDUCATION ---
    story.append(make_section_header("Education"))
    story.append(Spacer(1, 4))

    edu_table = Table([
        [
            Paragraph("<b>Worcester Polytechnic Institute</b> &mdash; M.S. Computer Science", item_title_style),
            Paragraph("Worcester, MA &nbsp;|&nbsp; Aug 2025", item_subtitle_style)
        ],
        [
            Paragraph("<b>Worcester Polytechnic Institute</b> &mdash; B.S. Computer Science, <i>With Distinction</i>", item_title_style),
            Paragraph("Worcester, MA &nbsp;|&nbsp; May 2024", item_subtitle_style)
        ]
    ], colWidths=[380, 176])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ]))
    story.append(edu_table)

    # Build document
    doc.build(story)

if __name__ == '__main__':
    os.makedirs("public", exist_ok=True)
    out_pdf = "public/resume.pdf"
    generate_pdf(out_pdf)
    
    # Verify page count
    reader = pypdf.PdfReader(out_pdf)
    print(f"Generated {out_pdf} with {len(reader.pages)} page(s)")
    assert len(reader.pages) == 1, f"Expected 1 page, got {len(reader.pages)}"
