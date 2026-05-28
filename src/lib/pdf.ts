import type { Encyclical } from '@/data/encyclicals';

export async function downloadPDF(encyclical: Encyclical): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentW = pageW - margin * 2;

  // Cover page
  doc.setFillColor(120, 20, 20);
  doc.rect(0, 0, pageW, pageH, 'F');
  doc.setTextColor(255, 215, 0);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  const titleLines = doc.splitTextToSize(encyclical.title, contentW);
  doc.text(titleLines, pageW / 2, 80, { align: 'center' });

  doc.setFontSize(16);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(255, 255, 255);
  const subtitleLines = doc.splitTextToSize(encyclical.subtitle, contentW);
  doc.text(subtitleLines, pageW / 2, 100, { align: 'center' });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`${encyclical.type} — ${encyclical.date}`, pageW / 2, 120, { align: 'center' });

  doc.setFontSize(10);
  doc.text('Papa Francisco · Santa Sede · vatican.va', pageW / 2, 135, { align: 'center' });

  // Content pages
  doc.addPage();
  let y = margin;

  const addText = (text: string, size: number, style: 'normal' | 'bold' | 'italic', color: [number, number, number]) => {
    doc.setFontSize(size);
    doc.setFont('helvetica', style);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentW);
    lines.forEach((line: string) => {
      if (y > pageH - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += size * 0.5;
    });
    y += 4;
  };

  // Summary
  addText('RESUMEN', 14, 'bold', [120, 20, 20]);
  addText(encyclical.summary.medium, 10, 'normal', [40, 40, 40]);
  y += 6;

  addText('PUNTOS CLAVE', 12, 'bold', [120, 20, 20]);
  encyclical.summary.keyPoints.forEach((pt) => {
    addText(`• ${pt}`, 10, 'normal', [40, 40, 40]);
  });
  y += 6;

  // Chapters
  encyclical.chapters.forEach((ch) => {
    if (y > pageH - 40) { doc.addPage(); y = margin; }
    addText(ch.title, 13, 'bold', [120, 20, 20]);
    ch.content.forEach((para) => {
      addText(para, 10, 'normal', [40, 40, 40]);
      y += 2;
    });
    y += 4;
  });

  // Footer on each page
  const totalPages = (doc.internal as unknown as { getNumberOfPages: () => number }).getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`${encyclical.title} — Página ${i} de ${totalPages}`, pageW / 2, pageH - 8, { align: 'center' });
  }

  doc.save(`${encyclical.slug}.pdf`);
}
