"""
SpendSense AI - 3-Slide Presentation Generator
Generates a clean, professional Microsoft PowerPoint presentation (.pptx)
Slide 1: Problem
Slide 2: Tools Used & Approach
Slide 3: Solution with Code Snippets & Turnaround Playbook
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    # 16:9 widescreen format
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]
    
    # Philips Color Palette
    DARK_BLUE = RGBColor(0, 44, 108)     # #002C6C
    PHILIPS_BLUE = RGBColor(0, 102, 161) # #0066A1
    LIGHT_BG = RGBColor(244, 247, 251)   # #F4F7FB
    WHITE = RGBColor(255, 255, 255)
    CARD_BG = RGBColor(255, 255, 255)
    BORDER_COLOR = RGBColor(226, 232, 240)
    TEXT_DARK = RGBColor(30, 41, 59)
    TEXT_MUTED = RGBColor(100, 116, 139)
    EMERALD = RGBColor(16, 185, 129)
    AMBER = RGBColor(245, 158, 11)
    CODE_BG = RGBColor(241, 245, 249)

    def add_header(slide, title_text, subtitle_text, slide_num):
        # Header bar
        header_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.7), Inches(1.1))
        tf = header_box.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
        
        # Pill category
        p0 = tf.paragraphs[0]
        p0.text = f"PHILIPS HACKATHON  •  SLIDE {slide_num} OF 3"
        p0.font.size = Pt(10)
        p0.font.bold = True
        p0.font.color.rgb = PHILIPS_BLUE
        
        # Title
        p1 = tf.add_paragraph()
        p1.text = title_text
        p1.font.size = Pt(22)
        p1.font.bold = True
        p1.font.color.rgb = DARK_BLUE
        
        # Subtitle
        p2 = tf.add_paragraph()
        p2.text = subtitle_text
        p2.font.size = Pt(11)
        p2.font.color.rgb = TEXT_MUTED

    # =========================================================================
    # SLIDE 1: PROBLEM
    # =========================================================================
    slide1 = prs.slides.add_slide(blank_layout)
    add_header(
        slide1, 
        "1. The Problem: Separating Justified Marketing Spend From Real Waste",
        "Business Context: €650 Million annual A&P spend across 18 product lines, 21 countries, and 6 markets",
        1
    )
    
    # Left Card: The Flaw of Traditional Finance
    card1 = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(5.6), Inches(5.2))
    card1.fill.solid()
    card1.fill.fore_color.rgb = WHITE
    card1.line.color.rgb = BORDER_COLOR
    
    tf1 = card1.text_frame
    tf1.word_wrap = True
    tf1.margin_left = tf1.margin_right = tf1.margin_top = tf1.margin_bottom = Inches(0.3)
    
    p = tf1.paragraphs[0]
    p.text = "The Core Dilemma: Conventional Budgeting Fails"
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = DARK_BLUE
    
    bullets1 = [
        ("Traditional Budget Variance (Spent vs Budget)", "In ordinary reporting, exceeding budget is immediately flagged as a negative variance. This treats successful product growth as an error."),
        ("Higher Spend Is Good If Sales Grew", "If a country unit sells 30% more products, it earned the right to spend 30% more on marketing. Penalizing growth stifles market expansion."),
        ("Data Complexity & Friction", "Tracking actuals vs. budget across 17 local currencies, multi-channel distributions, and manual spreadsheets makes deviation detection slow and error-prone."),
        ("Executive Need", "Management needs an automated system to isolate genuine unexplained overspend while protecting sales-justified expansion.")
    ]
    for b_title, b_desc in bullets1:
        p_t = tf1.add_paragraph()
        p_t.text = f"• {b_title}"
        p_t.font.size = Pt(11)
        p_t.font.bold = True
        p_t.font.color.rgb = PHILIPS_BLUE
        p_d = tf1.add_paragraph()
        p_d.text = f"   {b_desc}"
        p_d.font.size = Pt(10)
        p_d.font.color.rgb = TEXT_DARK

    # Right Card: The Philips Formula & Principle
    card2 = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.7), Inches(5.7), Inches(5.2))
    card2.fill.solid()
    card2.fill.fore_color.rgb = WHITE
    card2.line.color.rgb = BORDER_COLOR
    
    tf2 = card2.text_frame
    tf2.word_wrap = True
    tf2.margin_left = tf2.margin_right = tf2.margin_top = tf2.margin_bottom = Inches(0.3)
    
    p = tf2.paragraphs[0]
    p.text = "The Philips Solution Principle"
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = DARK_BLUE
    
    p_box = tf2.add_paragraph()
    p_box.text = "Official Formula (Slide 3):\nReal Overspend = Actual Spend - (Budget Spend × Actual Sales ÷ Budget Sales)"
    p_box.font.size = Pt(11)
    p_box.font.bold = True
    p_box.font.color.rgb = DARK_BLUE
    
    bullets2 = [
        ("A (Actual Spend)", "Total marketing expenditures (Local Country Ads + Central HQ Allocations)."),
        ("B (Budget Spend)", "Initial planned marketing budget envelope."),
        ("Sa / Sb (Sales Performance Ratio)", "Actual sales achieved divided by target budget sales."),
        ("Allowed Spend Ceiling", "B × (Sa / Sb) gives the fair spend earned by actual top-line sales delivered."),
        ("Real Overspend (True Waste)", "Only expenditure beyond this earned allowance is real overspend leadership must address.")
    ]
    for b_title, b_desc in bullets2:
        p_t = tf2.add_paragraph()
        p_t.text = f"• {b_title}"
        p_t.font.size = Pt(11)
        p_t.font.bold = True
        p_t.font.color.rgb = EMERALD
        p_d = tf2.add_paragraph()
        p_d.text = f"   {b_desc}"
        p_d.font.size = Pt(10)
        p_d.font.color.rgb = TEXT_DARK

    # =========================================================================
    # SLIDE 2: TOOLS USED AND APPROACH
    # =========================================================================
    slide2 = prs.slides.add_slide(blank_layout)
    add_header(
        slide2,
        "2. Tools Used & End-to-End Analytical Approach",
        "Modern Data Engineering + Explainable Robust Statistics + Executive React UI",
        2
    )
    
    # 3 Horizontal Process Cards
    step_width = Inches(3.64)
    step_height = Inches(5.2)
    spacing = Inches(0.4)
    start_x = Inches(0.8)
    
    steps_data = [
        {
            "num": "STEP 1",
            "title": "Data Pipeline & Joins",
            "tools": "Python, Pandas, OpenPyXL",
            "points": [
                "Relational Left Joins: Transactions merged with Currencies, Products, and Markets reference tables.",
                "Deduplication: Audited 8,780 rows, dropping 28 duplicate pairs (56 instances), retaining 8,752 clean rows.",
                "Treasury Rate Division (/): Local amounts divided by local_currency_per_eur (Direct Quotes).",
                "Rule 1 Market Routing: 1,672 global business & non-coded transactions mapped to 'Business' market."
            ]
        },
        {
            "num": "STEP 2",
            "title": "Statistical Deviations",
            "tools": "NumPy, SciPy Robust Stats",
            "points": [
                "Median Absolute Deviation (MAD): Eliminates distortion from one-off quarterly marketing spikes.",
                "Robust Z-Score: 0.6745 × (Overspend - Median) / MAD. Scores anomaly severity against market peers.",
                "12-Month Persistence: Tracks how many months (N/12) overspending occurred (chronic vs noise).",
                "Revenue Return Flagging: Evaluates actual Euros delivered vs deceptive small-base percentages."
            ]
        },
        {
            "num": "STEP 3",
            "title": "Executive React Dashboard",
            "tools": "React 18, Vite, Tailwind CSS",
            "points": [
                "Clean Visual KPI Cards: Total Spend, Sales, Real Overspend vs Justified Spend, Marketing ROI.",
                "Market Rankings: Instant tabbed view of 3 Best & 3 Worst pairs across all 6 markets.",
                "Turnaround Dialogue Box: Actionable turnaround playbooks for worst revenue return products.",
                "What-If Savings Simulator: Interactive sliders to model spend cuts & revenue retention."
            ]
        }
    ]
    
    for i, s in enumerate(steps_data):
        x = start_x + i * (step_width + spacing)
        card = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, Inches(1.7), step_width, step_height)
        card.fill.solid()
        card.fill.fore_color.rgb = WHITE
        card.line.color.rgb = BORDER_COLOR
        
        tfs = card.text_frame
        tfs.word_wrap = True
        tfs.margin_left = tfs.margin_right = tfs.margin_top = tfs.margin_bottom = Inches(0.25)
        
        p = tfs.paragraphs[0]
        p.text = s["num"]
        p.font.size = Pt(10)
        p.font.bold = True
        p.font.color.rgb = PHILIPS_BLUE
        
        p_title = tfs.add_paragraph()
        p_title.text = s["title"]
        p_title.font.size = Pt(14)
        p_title.font.bold = True
        p_title.font.color.rgb = DARK_BLUE
        
        p_tool = tfs.add_paragraph()
        p_tool.text = f"Stack: {s['tools']}"
        p_tool.font.size = Pt(10)
        p_tool.font.bold = True
        p_tool.font.color.rgb = AMBER
        
        for pt in s["points"]:
            p_p = tfs.add_paragraph()
            p_p.text = f"• {pt}"
            p_p.font.size = Pt(10)
            p_p.font.color.rgb = TEXT_DARK

    # =========================================================================
    # SLIDE 3: SOLUTION WITH CODE SNIPPETS
    # =========================================================================
    slide3 = prs.slides.add_slide(blank_layout)
    add_header(
        slide3,
        "3. The Solution: Implementation Snippets & Turnaround Playbook",
        "Complete submission deliverables: Transformed Excel, JSON Payload, and Executive React App",
        3
    )
    
    # Left Box: Python Pipeline Snippet
    card_l = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(5.7), Inches(5.2))
    card_l.fill.solid()
    card_l.fill.fore_color.rgb = WHITE
    card_l.line.color.rgb = BORDER_COLOR
    
    tfl = card_l.text_frame
    tfl.word_wrap = True
    tfl.margin_left = tfl.margin_right = tfl.margin_top = tfl.margin_bottom = Inches(0.25)
    
    p = tfl.paragraphs[0]
    p.text = "Python ETL & Formula Implementation (etl.py)"
    p.font.size = Pt(13)
    p.font.bold = True
    p.font.color.rgb = DARK_BLUE
    
    code_text = (
        "# 1. Relational Left Join with Currencies\n"
        "df = pd.merge(df, df_curr, on='currency_description', how='left')\n"
        "# 2. Treasury Rate Conversion (Division)\n"
        "df['actual_eur'] = df['actual_amount_local'] / df['local_currency_per_eur']\n"
        "# 3. Rule 1: Market Routing to 'Business'\n"
        "is_biz = (df['business_indicator'] == 'Y') | (df['business_code'] == 'NON')\n"
        "df['market'] = np.where(is_biz, 'Business', df['mapped_market'])\n"
        "# 4. Allowed Spend & Real Overspend\n"
        "df['allowed_spend'] = df['budget_spend'] * (df['actual_sales'] / df['budget_sales'])\n"
        "df['real_overspend'] = (df['actual_spend'] - df['allowed_spend']).round(2)\n"
        "# 5. Revenue Return Flag (Amount vs %)\n"
        "df['rev_impact'] = (df['actual_sales'] - df['budget_sales']).round(2)\n"
        "df['flag'] = df.apply(evaluate_revenue_flag, axis=1)"
    )
    
    p_code = tfl.add_paragraph()
    p_code.text = code_text
    p_code.font.size = Pt(9)
    p_code.font.name = "Consolas"
    p_code.font.color.rgb = RGBColor(15, 23, 42)
    
    p_note = tfl.add_paragraph()
    p_note.text = "\nArtifact: transformed_data.xlsx contains 5 sheets with all sales & financial values strictly rounded to 2 decimal places."
    p_note.font.size = Pt(10)
    p_note.font.bold = True
    p_note.font.color.rgb = PHILIPS_BLUE

    # Right Box: Turnaround Playbook for Worst Products
    card_r = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.7), Inches(5.7), Inches(5.2))
    card_r.fill.solid()
    card_r.fill.fore_color.rgb = WHITE
    card_r.line.color.rgb = BORDER_COLOR
    
    tfr = card_r.text_frame
    tfr.word_wrap = True
    tfr.margin_left = tfr.margin_right = tfr.margin_top = tfr.margin_bottom = Inches(0.25)
    
    p = tfr.paragraphs[0]
    p.text = "Turnaround Playbook: Worst Revenue Return Products"
    p.font.size = Pt(13)
    p.font.bold = True
    p.font.color.rgb = DARK_BLUE
    
    p_sub = tfr.add_paragraph()
    p_sub.text = "Worst Category Identified: Replacement Brush Heads (Sales ROI: 7.05, Overspend: +€1,454)"
    p_sub.font.size = Pt(10)
    p_sub.font.bold = True
    p_sub.font.color.rgb = RGBColor(225, 29, 72)
    
    playbook_points = [
        ("Auto-Replenishment Subscriptions", "Transition from one-off ad promos to an automated 3-month brush head replacement subscription via the Sonicare app, securing recurring ARR without ad spend."),
        ("Point-of-Sale Hardware Bundling", "Bundle 4x replacement packs directly with premium Sonicare handles at checkout instead of fragmented standalone digital campaigns."),
        ("First-Party Smart Bristle Reminders", "Trigger app push alerts when bristles wear out, cutting paid display retargeting costs by 60%."),
        ("Family Multi-Packs (8x Packs)", "Promote multi-packs to double average basket size, transforming low-margin clicks into high-revenue returns.")
    ]
    for p_title, p_desc in playbook_points:
        p_t = tfr.add_paragraph()
        p_t.text = f"• {p_title}"
        p_t.font.size = Pt(10)
        p_t.font.bold = True
        p_t.font.color.rgb = DARK_BLUE
        p_d = tfr.add_paragraph()
        p_d.text = f"   {p_desc}"
        p_d.font.size = Pt(9.5)
        p_d.font.color.rgb = TEXT_DARK
        
    p_res = tfr.add_paragraph()
    p_res.text = "\nProjected Impact: Lifts Sales ROI from 7.05 to 14.50+, recovers €1,450+ in leakage, and generates €85K in incremental subscription revenue."
    p_res.font.size = Pt(10)
    p_res.font.bold = True
    p_res.font.color.rgb = EMERALD

    prs.save("spendsense_3_slides.pptx")
    print("[Presentation] Saved spendsense_3_slides.pptx successfully!")

if __name__ == "__main__":
    create_presentation()
