import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates a clean, valid PDF 1.4 placeholder resume at public/Vamsi_Kondamudi_Resume.pdf
 * using only verified information provided by the user.
 */
function escapePdfText(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildPdf() {
  const lines = [
    // { text, x, y, size, font, color }
    { text: 'VAMSI KONDAMUDI', x: 54, y: 742, size: 22, font: 'F2', color: '0.039 0.086 0.157' },
    { text: 'Aspiring Data Analyst', x: 54, y: 720, size: 12, font: 'F2', color: '0.051 0.580 0.533' },
    { text: 'Vijayawada, Andhra Pradesh  |  vamsikondamudi7@gmail.com  |  8247341694', x: 54, y: 702, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: 'LinkedIn: https://linkedin.com/in/vamsi-kondamudi-60a870266', x: 54, y: 688, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },

    // Notice banner
    { text: 'PLACEHOLDER RESUME - Replace public/Vamsi_Kondamudi_Resume.pdf with your final PDF.', x: 64, y: 660, size: 8.5, font: 'F2', color: '0.051 0.580 0.533' },

    // Education
    { text: 'EDUCATION', x: 54, y: 626, size: 11, font: 'F2', color: '0.039 0.086 0.157' },
    { text: 'B.Tech Data Science (2022 - 2026)  |  CGPA: 7.5 / 10', x: 54, y: 606, size: 10.5, font: 'F2', color: '0.06 0.09 0.16' },
    { text: 'Vikas College of Engineering and Technology, Vijayawada', x: 54, y: 591, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },

    // Technical Skills
    { text: 'TECHNICAL SKILLS', x: 54, y: 557, size: 11, font: 'F2', color: '0.039 0.086 0.157' },
    { text: 'Python, SQL, Tableau, Excel, Pandas, NumPy, Matplotlib,', x: 54, y: 538, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: 'Data Cleaning, Exploratory Data Analysis (EDA), Data Visualization, Jupyter Notebook', x: 54, y: 523, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },

    // Internships
    { text: 'INTERNSHIPS', x: 54, y: 489, size: 11, font: 'F2', color: '0.039 0.086 0.157' },
    { text: '- Data Analytics with Tableau  -  SmartInternz (APSCHE)', x: 54, y: 470, size: 9.8, font: 'F1', color: '0.06 0.09 0.16' },
    { text: '- Data Analysis Using Python  -  APSSDC / Edunet Foundation', x: 54, y: 453, size: 9.8, font: 'F1', color: '0.06 0.09 0.16' },
    { text: '- Software Engineer Intern  -  SHNOOR International LLC', x: 54, y: 436, size: 9.5, font: 'F1', color: '0.35 0.42 0.50' },

    // Featured Projects
    { text: 'PROJECTS', x: 54, y: 400, size: 11, font: 'F2', color: '0.039 0.086 0.157' },
    { text: '1. Toycraft Manufacturing Dashboard (Tableau)', x: 54, y: 380, size: 10.5, font: 'F2', color: '0.06 0.09 0.16' },
    { text: '   - Created interactive Tableau dashboards.', x: 54, y: 364, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: '   - Visualized sales and production metrics.', x: 54, y: 350, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: '   - Used calculated fields, filters and parameters.', x: 54, y: 336, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: '   - Focused on business insights and data-driven decision-making.', x: 54, y: 322, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },

    { text: '2. HR Attrition Analysis (Python, Pandas, NumPy, Matplotlib)', x: 54, y: 294, size: 10.5, font: 'F2', color: '0.06 0.09 0.16' },
    { text: '   - Analyzed HR Attrition data using Python.', x: 54, y: 278, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: '   - Used Pandas, NumPy and Matplotlib.', x: 54, y: 264, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: '   - Performed data cleaning, transformation and EDA.', x: 54, y: 250, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },
    { text: '   - Identified trends and presented insights through visualizations and summary reports.', x: 54, y: 236, size: 9.5, font: 'F1', color: '0.24 0.31 0.40' },

    // Certifications
    { text: 'CERTIFICATIONS', x: 54, y: 200, size: 11, font: 'F2', color: '0.039 0.086 0.157' },
    { text: '- Data Analytics with Tableau  -  SmartInternz (APSCHE)', x: 54, y: 180, size: 9.8, font: 'F1', color: '0.06 0.09 0.16' },
    { text: '- Data Analysis using Python, AI/ML  -  APSSDC / Edunet Foundation', x: 54, y: 163, size: 9.8, font: 'F1', color: '0.06 0.09 0.16' },
    { text: '- Getting Started with Data  -  IBM', x: 54, y: 146, size: 9.8, font: 'F1', color: '0.06 0.09 0.16' },
  ];

  // Top navy accent bar + section rule lines
  const drawCommands = [
    '0.039 0.086 0.157 rg',
    '0 778 612 14 re f',
    '0.051 0.580 0.533 rg',
    '0 774 612 4 re f',
    // Placeholder border box
    '0.957 0.969 0.984 rg',
    '54 652 504 22 re f',
    '0.051 0.580 0.533 RG 0.8 w',
    '54 652 504 22 re S',
    // Divider lines beneath section headings
    '0.83 0.87 0.92 RG 0.8 w',
    '54 620 m 558 620 l S',
    '54 551 m 558 551 l S',
    '54 483 m 558 483 l S',
    '54 394 m 558 394 l S',
    '54 194 m 558 194 l S',
  ];

  for (const item of lines) {
    drawCommands.push(`${item.color} rg`);
    drawCommands.push(`BT /${item.font} ${item.size} Tf 1 0 0 1 ${item.x} ${item.y} Tm (${escapePdfText(item.text)}) Tj ET`);
  }

  const streamContent = drawCommands.join('\n') + '\n';
  const streamLength = Buffer.byteLength(streamContent, 'utf8');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamContent}endstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const outPath = path.resolve('public', 'Vamsi_Kondamudi_Resume.pdf');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pdf, 'binary');
  console.log(`Generated ${outPath} (${Buffer.byteLength(pdf, 'utf8')} bytes)`);
}

buildPdf();
