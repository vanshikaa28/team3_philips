import os
import sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 11 * inch - 36, "SpendSense AI — Prompt Engineering & Project Lifecycle Archive")
            self.setStrokeColor(colors.HexColor("#CBD5E1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * inch - 42, 8.5 * inch - 54, 11 * inch - 42)
        
        # Footer
        footer_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 36, footer_text)
        self.drawString(54, 36, "CONFIDENTIAL & PROPRIETARY — Philips A&P Optimization Hackathon Project")
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.5)
        self.line(54, 46, 8.5 * inch - 54, 46)
        self.restoreState()

def build_pdf(filename="prompts.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=colors.HexColor('#004B87')
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#475569')
    )
    
    h1_style = ParagraphStyle(
        'H1',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=colors.HexColor('#004B87'),
        spaceBefore=14,
        spaceAfter=6,
        keepWithNext=True
    )
    
    h2_style = ParagraphStyle(
        'H2',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#334155')
    )
    
    body_bold = ParagraphStyle(
        'BodyBold',
        parent=body_style,
        fontName='Helvetica-Bold'
    )

    prompt_box_style = ParagraphStyle(
        'PromptBox',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#0F172A')
    )
    
    tag_style = ParagraphStyle(
        'TagStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.HexColor('#004B87')
    )
    
    outcome_style = ParagraphStyle(
        'OutcomeStyle',
        parent=body_style,
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#1E293B')
    )

    story = []

    # Title Banner Table
    banner_data = [
        [
            Paragraph("SpendSense AI — Prompt Archive", title_style),
        ],
        [
            Paragraph("Complete Chronological Prompt Engineering & Specification Blueprint for End-to-End A&P Analytics Platform", subtitle_style)
        ]
    ]
    banner_table = Table(banner_data, colWidths=[504])
    banner_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F0F7FF')),
        ('PADDING', (0,0), (-1,-1), 12),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#BAE6FD')),
        ('BOTTOMPADDING', (0,0), (-1,0), 4),
        ('TOPPADDING', (0,1), (-1,1), 4),
    ]))
    story.append(banner_table)
    story.append(Spacer(1, 10))

    # Metadata Card
    meta_data = [
        [Paragraph("<b>Project:</b> SpendSense AI Analytics Platform", body_style), Paragraph("<b>Target Focus:</b> Philips A&P Optimization Hackathon", body_style)],
        [Paragraph("<b>Components:</b> ETL, Analytics, UI, Deck, Playbooks", body_style), Paragraph("<b>Format:</b> Relational Joins, Robust MAD, Dual-Thresholds", body_style)],
    ]
    meta_table = Table(meta_data, colWidths=[252, 252])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 12))

    # Executive Overview
    story.append(Paragraph("Document Overview", h1_style))
    story.append(Paragraph(
        "This document compiles all user instructions, natural language prompts, engineering guidance questions, "
        "and algorithmic specifications that shaped the design, implementation, and deployment of the <b>SpendSense AI</b> system. "
        "Each section includes the prompt context, exact user prompt transcript, and the corresponding engineering outcome delivered.",
        body_style
    ))
    story.append(Spacer(1, 10))

    # Prompt Items Definition
    prompts = [
        {
            "id": "PROMPT 01",
            "phase": "Phase 1: Hackathon Problem Discovery & Architecture",
            "title": "Initial Problem Statement & Multi-Disciplinary Challenge Formulation",
            "source": "ChatGPT Hackathon Initial Briefing",
            "prompt": (
                "\"this is a problem a statement for a hackathon. As a data analyst and engineer "
                "come up with a unique solutions and approach to solve this and I'm also provinding with data. "
                "Come up with the innovative approach visualization, data transformation and end result\""
            ),
            "outcome": (
                "<b>Architectural Foundation Established:</b> Designed a modular 4-stage pipeline architecture "
                "(ETL Ingestion, Robust Statistical Modeling, Automated Decision Engine, and Executive Presentation Layer). "
                "Formulated the core paradigm of detecting 'phantom spend' and uncoupling healthy promotional growth from destructive margin erosion."
            )
        },
        {
            "id": "PROMPT 02",
            "phase": "Phase 1: Dataset Hand-off & Methodological Justification",
            "title": "Data Grounding & Methodological Rationale",
            "source": "ChatGPT Interactive Brainstorming",
            "prompt": (
                "\"so now you have with the data set .. come up with approaches and why doing this\""
            ),
            "outcome": (
                "<b>Data Grounding & Domain Strategy:</b> Cataloged the 4 relational sheets (Financials, Markets, Currencies, Products). "
                "Justified why classical linear regression and arbitrary thresholding fail on highly skewed marketing distributions, "
                "mandating robust statistics (Median Absolute Deviation) and multi-currency standardization."
            )
        },
        {
            "id": "PROMPT 03",
            "phase": "Phase 2: Project Orchestration & Full Solution Build",
            "title": "End-to-End Application Engineering & Code Generation",
            "source": "Antigravity Assistant Task Initialization",
            "prompt": (
                "\"https://chatgpt.com/share/6b07c4d1-4600-83e8-bad9-5a95218bc4a5\n\n"
                "now based on the chat upload build the project\""
            ),
            "outcome": (
                "<b>Complete Codebase Implementation:</b> Ingested chat transcripts and presentation requirements. "
                "Engineered Python pipeline scripts (<code>etl.py</code>, <code>analytics.py</code>, <code>export_engine.py</code>, <code>run_pipeline.py</code>) "
                "and an interactive React single-page application with Tailwind CSS, KPI counters, and audit trail tables."
            )
        },
        {
            "id": "PROMPT 04",
            "phase": "Phase 3: Relational Data Engineering & Currency Conversion",
            "title": "Relational Joins & Treasury Exchange Rate Logic Selection",
            "source": "Refinement Request #1",
            "prompt": (
                "\"1. In etl in data use joins and covert the currencies value into one like most probably / or * . "
                "suggest which one is better and then implement\""
            ),
            "outcome": (
                "<b>Relational Joins & Currency Division Implemented:</b> "
                "Evaluated multiplication vs. division based on the Treasury convention in <code>advertising_promotion_data 1.xlsx</code> "
                "(which specifies 'Exchange rate from EUR', e.g. 1 EUR = 88.5 INR). Confirmed division (<code>EUR = Local_Spend / Exchange_Rate</code>) "
                "is mathematically correct. Applied Pandas relational left joins on <code>currencies</code>, <code>markets</code>, and <code>products</code>."
            )
        },
        {
            "id": "PROMPT 05",
            "phase": "Phase 4: Excel Transformation, Decimal Precision & Dual-Condition Revenue Return Logic",
            "title": "Two-Decimal Precision & Weighted Significance Revenue Flagging",
            "source": "Refinement Request #2",
            "prompt": (
                "\"fix the transformed_data excel : transform the sales value into round upto decimal point 2. \n"
                "and for ex if the result percent value 8% for 1000 and 20 % 10000 then according to the final percent result only mentioned the flag or not. "
                "Like it actually giving a revenue based on the % find out based on the amount.  \n"
                "Make the react ui interactive but clear , don't add too much notes and theory. \n"
                "after that based on the analysis which product are come up with worst revenue return then come up with ideas a dialogue box to make it best product\""
            ),
            "outcome": (
                "<b>Precision, Dual-Condition Flagging & Modal Dialogues:</b><br/>"
                "1. Rounded all sales and spend values in <code>transformed_data.xlsx</code> strictly to 2 decimal places.<br/>"
                "2. Formulated Dual-Threshold Revenue Return Flagging: flags only if Return &lt; 5.0% AND Absolute Revenue Return &lt; 2,000,000 EUR, "
                "ensuring high-percentage small accounts or low-percentage giant accounts are properly contextualized.<br/>"
                "3. Added Interactive Product Turnaround Dialogue Box in React with 30-60-90 day tactical playbooks for worst-performing products."
            )
        },
        {
            "id": "PROMPT 06",
            "phase": "Phase 5: Cognitive Simplification & Mathematical Reference Manual",
            "title": "Plain-Language Content Simplification & Formula Compendium",
            "source": "Refinement Request #3",
            "prompt": (
                "\"make the word contents into simplar way for easy understanding. Add all the formaulas used in the project\""
            ),
            "outcome": (
                "<b>Executive Simplification & Formula Reference:</b> Simplified all technical jargon across UI and outputs into concise executive language. "
                "Added a comprehensive, accessible 'Mathematical Formula Manual' modal inside the React dashboard and export sheets covering: "
                "EUR Currency Conversion, Median Absolute Deviation (MAD), Modified Z-Score, A&P-to-Sales Ratio, Annual Sales Growth, 12-Month Persistence, and Weighted Revenue Return."
            )
        },
        {
            "id": "PROMPT 07",
            "phase": "Phase 6: Executive Synthesis & Presentation Deck",
            "title": "3-Slide Executive PowerPoint Generation",
            "source": "Refinement Request #4",
            "prompt": (
                "\"make a ppt of 3 slides.\n"
                "1: problem\n"
                "2: tools used and approach\n"
                "3. solution with snippents\n"
                "give simple microsoft ppt\""
            ),
            "outcome": (
                "<b>Production PowerPoint Deck Generated:</b> Engineered <code>create_presentation.py</code> with <code>python-pptx</code> to produce "
                "<code>spendsense_3_slides.pptx</code> following Philips brand colors (#004B87, #00A3E0, #F8FAFC) featuring: "
                "Slide 1 (The Advertising & Promotion Challenge), Slide 2 (Tools & Relational MAD Methodology), and Slide 3 (Interactive Solution & Turnaround Playbooks)."
            )
        },
        {
            "id": "PROMPT 08",
            "phase": "Phase 7: Comprehensive Prompt Engineering Documentation Export",
            "title": "Universal Prompts PDF Generation",
            "source": "Refinement Request #5 (Current)",
            "prompt": (
                "\"give the prompts in pdf\""
            ),
            "outcome": (
                "<b>Publication-Quality PDF Documentation:</b> Built <code>prompts.pdf</code> using ReportLab featuring complete prompt transcripts, "
                "architectural context, algorithmic explanations, execution artifacts, and diagnostic prompt templates."
            )
        }
    ]

    for p in prompts:
        # Prompt card table
        card_content = [
            [
                Paragraph(f"<b>{p['id']}</b> — {p['title']}", h2_style),
            ],
            [
                Paragraph(f"<b>Context & Phase:</b> {p['phase']} | <b>Origin:</b> {p['source']}", tag_style),
            ],
            [
                Paragraph("<b>Exact User Prompt:</b>", body_bold),
            ],
            [
                Paragraph(p['prompt'].replace('\n', '<br/>'), prompt_box_style),
            ],
            [
                Paragraph("<b>Engineering Implementation & Deliverable:</b>", body_bold),
            ],
            [
                Paragraph(p['outcome'], outcome_style),
            ]
        ]
        
        card_table = Table(card_content, colWidths=[492])
        card_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FFFFFF')),
            ('BACKGROUND', (0,3), (-1,3), colors.HexColor('#F1F5F9')),
            ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#CBD5E1')),
            ('PADDING', (0,0), (-1,-1), 6),
            ('BOTTOMPADDING', (0,0), (-1,0), 2),
            ('TOPPADDING', (0,1), (-1,1), 0),
            ('BOTTOMPADDING', (0,1), (-1,1), 4),
            ('LINEBELOW', (0,1), (-1,1), 0.5, colors.HexColor('#E2E8F0')),
            ('PADDING', (0,3), (-1,3), 8),
            ('BOX', (0,3), (-1,3), 0.5, colors.HexColor('#CBD5E1')),
        ]))
        
        story.append(KeepTogether([card_table, Spacer(1, 8)]))

    # Section: Automated System Prompt Templates
    story.append(Spacer(1, 6))
    story.append(Paragraph("System Prompt Templates for Diagnostic Commentary & Turnaround Plans", h1_style))
    story.append(Paragraph(
        "In addition to interactive user prompts, SpendSense AI incorporates structured prompt templates to generate "
        "autonomous diagnostic commentary and 30-60-90 day turnaround strategies for underperforming product lines.",
        body_style
    ))
    story.append(Spacer(1, 8))

    system_prompts = [
        {
            "role": "Product Turnaround Strategy Generator",
            "objective": "Transform worst-return products into sustainable profit drivers",
            "template": (
                "\"You are the Lead Marketing Optimization Strategist. Given a product with persistent marketing spend "
                "deviations and a revenue return of {revenue_return_pct}% on an expenditure of {spend_eur} EUR in Market {market}:\n"
                "1. Diagnose root causes: Is this saturation, mismatched targeting, promo-chasing, or channel decay?\n"
                "2. Formulate a 30-Day Stabilization Plan (immediate budget re-allocation & voucher caps).\n"
                "3. Formulate a 60-Day Channel Audit (elasticity re-testing, agency fee renegotiation).\n"
                "4. Formulate a 90-Day Structural Transformation (re-positioning, shifting to high-margin SKUs).\n"
                "Output as structured, actionable JSON cards for dashboard integration.\""
            )
        },
        {
            "role": "Outlier Attribution & Anomaly Classifier",
            "objective": "Distinguish healthy growth surges from structural overspend",
            "template": (
                "\"Analyze product {product_id} in market {market} showing Modified Z-Score of {mod_z} and Persistence {persistence_months} mos.\n"
                "Sales Growth = {growth_pct}%, Spend Growth = {spend_growth_pct}%.\n"
                "If Sales Growth >= Spend Growth, classify as 'Healthy Strategic Expansion'.\n"
                "If Spend Growth > Sales Growth + 15%, classify as 'Inefficient Spending Leaks' and compute recoverable budget.\""
            )
        }
    ]

    for sp in system_prompts:
        sp_content = [
            [Paragraph(f"<b>System Persona:</b> {sp['role']}", h2_style)],
            [Paragraph(f"<b>Objective:</b> {sp['objective']}", tag_style)],
            [Paragraph(sp['template'].replace('\n', '<br/>'), prompt_box_style)]
        ]
        sp_table = Table(sp_content, colWidths=[492])
        sp_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FAF5FF')),
            ('BACKGROUND', (0,2), (-1,2), colors.HexColor('#F3E8FF')),
            ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#D8B4FE')),
            ('PADDING', (0,0), (-1,-1), 6),
            ('BOX', (0,2), (-1,2), 0.5, colors.HexColor('#C084FC')),
        ]))
        story.append(KeepTogether([sp_table, Spacer(1, 8)]))

    # Summary table
    story.append(Spacer(1, 8))
    story.append(Paragraph("Prompt Execution & Artifact Summary", h1_style))
    summary_data = [
        ["#", "Key Prompt Scope", "Method / Tool", "Generated Artifact"],
        ["01", "Hackathon Problem Statement", "System Formulation", "Project Architecture"],
        ["02", "Methodology & Approach", "Data Grounding", "Analytics Design"],
        ["03", "Build Entire Application", "Python, React, Tailwind", "Full Codebase"],
        ["04", "Relational Joins & Currency", "pd.merge, Treasury Division", "clean_monthly_spend.csv, etl.py"],
        ["05", "Rounding & Dual-Thresholds", "Decimal 2, Return & Abs Limit", "transformed_data.xlsx, Turnarounds"],
        ["06", "Simplification & Formulas", "Plain-English, Formula Compendium", "Modal Cheat-sheet, Export sheets"],
        ["07", "3-Slide Executive PPT", "python-pptx, Philips Theme", "spendsense_3_slides.pptx"],
        ["08", "Documentation Export", "ReportLab PDF Engine", "prompts.pdf"]
    ]
    summary_table = Table([[Paragraph(c, body_bold if r == 0 else body_style) for c in row] for r, row in enumerate(summary_data)], colWidths=[24, 170, 140, 158])
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#004B87')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('BOTTOMPADDING', (0,0), (-1,0), 5),
        ('TOPPADDING', (0,0), (-1,0), 5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor('#F8FAFC'), colors.HexColor('#FFFFFF')]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('PADDING', (0,1), (-1,-1), 4),
    ]))
    for row_idx in range(len(summary_data)):
        if row_idx == 0:
            for col_idx in range(4):
                summary_table.setStyle(TableStyle([
                    ('TEXTCOLOR', (col_idx, 0), (col_idx, 0), colors.white)
                ]))
    story.append(summary_table)

    # Build document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF generated successfully: {filename}")

if __name__ == '__main__':
    build_pdf("prompts.pdf")
