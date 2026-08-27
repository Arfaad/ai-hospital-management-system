"""
Convert AI HMS Design Document from Markdown to PDF using fpdf2.
fpdf2 has built-in markdown support for bold, italic, and underline,
plus we manually handle headers, tables, code blocks, etc.
"""
from fpdf import FPDF
import re
import os

class HMSDocumentPDF(FPDF):
    def __init__(self):
        super().__init__('P', 'mm', 'A4')
        self.set_auto_page_break(True, margin=25)
        self.add_page()
        
    def header(self):
        if self.page_no() > 1:
            self.set_font('Helvetica', 'I', 8)
            self.set_text_color(120, 120, 120)
            self.cell(0, 5, 'AI Hospital Management System - Complete Design & Architecture Document', 0, 1, 'C')
            self.line(10, 12, 200, 12)
            self.ln(3)
    
    def footer(self):
        self.set_y(-15)
        self.set_font('Helvetica', 'I', 8)
        self.set_text_color(120, 120, 120)
        self.cell(0, 10, f'Page {self.page_no()}/{{nb}}', 0, 0, 'C')
    
    def add_title_page(self):
        self.ln(50)
        self.set_font('Helvetica', 'B', 32)
        self.set_text_color(15, 52, 96)
        self.cell(0, 15, 'AI HOSPITAL', 0, 1, 'C')
        self.cell(0, 15, 'MANAGEMENT SYSTEM', 0, 1, 'C')
        self.ln(10)
        self.set_draw_color(233, 69, 96)
        self.set_line_width(1)
        self.line(50, self.get_y(), 160, self.get_y())
        self.ln(10)
        self.set_font('Helvetica', '', 18)
        self.set_text_color(22, 33, 62)
        self.cell(0, 10, 'Complete Design & Architecture Document', 0, 1, 'C')
        self.ln(5)
        self.set_font('Helvetica', '', 14)
        self.set_text_color(80, 80, 80)
        self.cell(0, 8, 'Database Design | Spring Boot Architecture | REST APIs | Development Plan', 0, 1, 'C')
        self.ln(30)
        self.set_font('Helvetica', '', 12)
        self.set_text_color(100, 100, 100)
        self.cell(0, 7, 'Version 1.0', 0, 1, 'C')
        self.cell(0, 7, 'August 2026', 0, 1, 'C')
        self.ln(20)
        
        # Info box
        self.set_fill_color(240, 243, 248)
        self.set_draw_color(15, 52, 96)
        self.rect(40, self.get_y(), 130, 40, 'DF')
        self.set_font('Helvetica', 'B', 10)
        self.set_text_color(15, 52, 96)
        y = self.get_y() + 5
        self.set_xy(45, y)
        self.cell(120, 6, 'Document Contents:', 0, 1)
        self.set_font('Helvetica', '', 9)
        self.set_text_color(60, 60, 60)
        items = [
            'Complete ER Diagram & 33 Database Tables',
            'Spring Boot Package Structure (16 Modules)',
            '130 REST API Endpoints',
            'AI/RAG Architecture & Security Design',
            '18-Week Step-by-Step Development Plan',
        ]
        for item in items:
            y += 6
            self.set_xy(48, y)
            self.cell(115, 6, f'   {item}', 0, 1)
        
        self.add_page()

    def add_h1(self, text):
        self.ln(5)
        if self.get_y() > 240:
            self.add_page()
        self.set_font('Helvetica', 'B', 20)
        self.set_text_color(15, 52, 96)
        safe = text.encode('latin-1', 'replace').decode('latin-1')
        self.cell(0, 12, safe, 0, 1)
        self.set_draw_color(15, 52, 96)
        self.set_line_width(0.7)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(4)

    def add_h2(self, text):
        self.ln(3)
        if self.get_y() > 250:
            self.add_page()
        self.set_font('Helvetica', 'B', 15)
        self.set_text_color(22, 33, 62)
        safe = text.encode('latin-1', 'replace').decode('latin-1')
        self.cell(0, 10, safe, 0, 1)
        self.set_draw_color(233, 69, 96)
        self.set_line_width(0.4)
        self.line(10, self.get_y(), 100, self.get_y())
        self.ln(3)

    def add_h3(self, text):
        self.ln(2)
        if self.get_y() > 260:
            self.add_page()
        self.set_font('Helvetica', 'B', 12)
        self.set_text_color(15, 52, 96)
        safe = text.encode('latin-1', 'replace').decode('latin-1')
        self.cell(0, 8, safe, 0, 1)
        self.ln(1)

    def add_h4(self, text):
        if self.get_y() > 265:
            self.add_page()
        self.set_font('Helvetica', 'BI', 11)
        self.set_text_color(83, 52, 131)
        safe = text.encode('latin-1', 'replace').decode('latin-1')
        self.cell(0, 7, safe, 0, 1)
        self.ln(1)

    def add_paragraph(self, text):
        self.set_font('Helvetica', '', 10)
        self.set_text_color(30, 30, 30)
        safe = text.encode('latin-1', 'replace').decode('latin-1')
        # Handle bold markers
        safe = safe.replace('**', '')
        safe = safe.replace('`', '')
        self.multi_cell(0, 5.5, safe)
        self.ln(2)

    def add_code_block(self, code):
        self.ln(2)
        if self.get_y() > 240:
            self.add_page()
        self.set_fill_color(30, 30, 46)
        self.set_text_color(220, 220, 220)
        self.set_font('Courier', '', 8)
        
        lines = code.split('\n')
        # Calculate height
        block_height = len(lines) * 4.5 + 6
        if self.get_y() + block_height > 275:
            self.add_page()
        
        start_y = self.get_y()
        self.rect(10, start_y, 190, block_height, 'F')
        
        self.set_xy(13, start_y + 3)
        for line in lines:
            safe = line.encode('latin-1', 'replace').decode('latin-1')
            if len(safe) > 95:
                safe = safe[:95] + '...'
            self.cell(0, 4.5, safe, 0, 1)
            self.set_x(13)
        
        self.set_y(start_y + block_height + 2)
        self.ln(2)

    def add_table(self, headers, rows):
        self.ln(2)
        if self.get_y() > 240:
            self.add_page()
        
        num_cols = len(headers)
        available_width = 190
        col_widths = [available_width / num_cols] * num_cols
        
        # Adjust widths for common patterns
        if num_cols == 2:
            col_widths = [80, 110]
        elif num_cols == 3:
            col_widths = [55, 65, 70]
        elif num_cols == 4:
            col_widths = [40, 45, 55, 50]
        elif num_cols == 5:
            col_widths = [35, 35, 38, 40, 42]
        elif num_cols == 6:
            col_widths = [30, 30, 30, 35, 35, 30]
        elif num_cols >= 7:
            col_widths = [available_width / num_cols] * num_cols
        
        # Headers
        self.set_fill_color(15, 52, 96)
        self.set_text_color(255, 255, 255)
        self.set_font('Helvetica', 'B', 8)
        for i, header in enumerate(headers):
            w = col_widths[i] if i < len(col_widths) else 30
            safe = header.encode('latin-1', 'replace').decode('latin-1')
            if len(safe) > int(w/2):
                safe = safe[:int(w/2)]
            self.cell(w, 7, f' {safe}', 1, 0, 'L', True)
        self.ln()
        
        # Rows
        self.set_font('Helvetica', '', 7.5)
        for row_idx, row in enumerate(rows):
            if self.get_y() > 270:
                self.add_page()
                # Reprint headers
                self.set_fill_color(15, 52, 96)
                self.set_text_color(255, 255, 255)
                self.set_font('Helvetica', 'B', 8)
                for i, header in enumerate(headers):
                    w = col_widths[i] if i < len(col_widths) else 30
                    safe = header.encode('latin-1', 'replace').decode('latin-1')
                    self.cell(w, 7, f' {safe}', 1, 0, 'L', True)
                self.ln()
                self.set_font('Helvetica', '', 7.5)
            
            if row_idx % 2 == 0:
                self.set_fill_color(248, 249, 250)
            else:
                self.set_fill_color(255, 255, 255)
            self.set_text_color(30, 30, 30)
            
            for i, cell in enumerate(row):
                w = col_widths[i] if i < len(col_widths) else 30
                safe = str(cell).encode('latin-1', 'replace').decode('latin-1')
                safe = safe.replace('**', '').replace('`', '')
                if len(safe) > int(w/1.8):
                    safe = safe[:int(w/1.8)] + '..'
                self.cell(w, 6, f' {safe}', 1, 0, 'L', True)
            self.ln()
        
        self.ln(3)

    def add_bullet(self, text, indent=0):
        self.set_font('Helvetica', '', 10)
        self.set_text_color(30, 30, 30)
        x = 15 + indent * 5
        self.set_x(x)
        safe = text.encode('latin-1', 'replace').decode('latin-1')
        safe = safe.replace('**', '').replace('`', '')
        bullet = chr(149)  # bullet character
        self.cell(0, 5.5, f'  {bullet}  {safe}', 0, 1)

    def add_separator(self):
        self.ln(3)
        self.set_draw_color(200, 200, 200)
        self.set_line_width(0.3)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(3)


def parse_and_build_pdf(md_file, pdf_file):
    with open(md_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    pdf = HMSDocumentPDF()
    pdf.alias_nb_pages()
    pdf.add_title_page()
    
    i = 0
    in_code = False
    code_buffer = []
    in_table = False
    table_headers = []
    table_rows = []
    
    while i < len(lines):
        line = lines[i].rstrip('\n')
        
        # Handle code blocks
        if line.startswith('```'):
            if in_code:
                # End code block
                pdf.add_code_block('\n'.join(code_buffer))
                code_buffer = []
                in_code = False
            else:
                # Flush table if pending
                if in_table:
                    pdf.add_table(table_headers, table_rows)
                    in_table = False
                    table_headers = []
                    table_rows = []
                in_code = True
            i += 1
            continue
        
        if in_code:
            code_buffer.append(line)
            i += 1
            continue
        
        # Handle tables
        if '|' in line and line.strip().startswith('|'):
            cells = [c.strip() for c in line.strip().split('|')]
            cells = [c for c in cells if c]  # Remove empty
            
            # Check if separator row
            if all(re.match(r'^[-:]+$', c) for c in cells):
                i += 1
                continue
            
            if not in_table:
                in_table = True
                table_headers = cells
            else:
                table_rows.append(cells)
            i += 1
            continue
        else:
            if in_table:
                pdf.add_table(table_headers, table_rows)
                in_table = False
                table_headers = []
                table_rows = []
        
        # Headers
        if line.startswith('# ') and not line.startswith('## '):
            text = line[2:].strip()
            pdf.add_h1(text)
            i += 1
            continue
        
        if line.startswith('## '):
            text = line[3:].strip()
            pdf.add_h2(text)
            i += 1
            continue
        
        if line.startswith('### '):
            text = line[4:].strip()
            pdf.add_h3(text)
            i += 1
            continue
        
        if line.startswith('#### '):
            text = line[5:].strip()
            pdf.add_h4(text)
            i += 1
            continue
        
        # Horizontal rule
        if line.strip() == '---':
            pdf.add_separator()
            i += 1
            continue
        
        # Bullet points
        if line.strip().startswith('* ') or line.strip().startswith('- '):
            text = re.sub(r'^[\s]*[\*\-]\s+', '', line)
            indent = (len(line) - len(line.lstrip())) // 2
            pdf.add_bullet(text, indent)
            i += 1
            continue
        
        # Blockquote
        if line.strip().startswith('>'):
            text = line.strip().lstrip('>').strip()
            if text.startswith('"') or text:
                pdf.set_font('Helvetica', 'I', 10)
                pdf.set_text_color(100, 100, 100)
                safe = text.encode('latin-1', 'replace').decode('latin-1')
                x = pdf.get_x()
                pdf.set_x(20)
                pdf.multi_cell(170, 5.5, safe)
                pdf.ln(2)
            i += 1
            continue
        
        # Empty line
        if line.strip() == '':
            pdf.ln(2)
            i += 1
            continue
        
        # Regular paragraph
        pdf.add_paragraph(line)
        i += 1
    
    # Flush remaining table
    if in_table:
        pdf.add_table(table_headers, table_rows)
    
    pdf.output(pdf_file)
    file_size = os.path.getsize(pdf_file) / 1024
    print(f"PDF created successfully!")
    print(f"Location: {pdf_file}")
    print(f"File size: {file_size:.1f} KB")


if __name__ == '__main__':
    md_file = r"c:\Users\shaik\Desktop\AI HMS\AI_Hospital_Management_System_Complete_Design_Document.md"
    pdf_file = r"c:\Users\shaik\Desktop\AI HMS\AI_Hospital_Management_System_Complete_Design_Document.pdf"
    parse_and_build_pdf(md_file, pdf_file)
