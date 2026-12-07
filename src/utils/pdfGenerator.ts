import { jsPDF } from 'jspdf';
import type { BusinessSettings, MaterialPriceEntry } from '../types/domain';
import { formatIndianNumber } from './formatters';

export function generatePriceListPdf(
  business: BusinessSettings,
  entries: MaterialPriceEntry[]
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 40;
  let y = 50;

  doc.setFillColor(11, 13, 15);
  doc.rect(0, 0, 595, 96, 'F');
  doc.setTextColor(201, 164, 92);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(business.companyName.toUpperCase(), margin, y);
  y += 18;
  doc.setTextColor(248, 246, 240);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`Approved Material Specifications & Price List | ${business.contactPhone}`, margin, y);

  y = 128;
  doc.setTextColor(11, 13, 15);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('MATERIAL PRICE SCHEDULE', margin, y);
  y += 16;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(95, 95, 102);
  doc.text(`Office: ${business.officeAddress}`, margin, y);

  y += 24;
  doc.setFillColor(24, 26, 29);
  doc.rect(margin, y, 515, 24, 'F');
  doc.setTextColor(201, 164, 92);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('MATERIAL', margin + 8, y + 15);
  doc.text('BRAND', margin + 175, y + 15);
  doc.text('GRADE / SIZE', margin + 265, y + 15);
  doc.text('UNIT', margin + 365, y + 15);
  doc.text('RATE', margin + 430, y + 15);
  y += 30;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  entries.forEach((item, index) => {
    if (y > 760) {
      doc.addPage();
      y = 50;
    }
    if (index % 2 === 1) {
      doc.setFillColor(248, 246, 240);
      doc.rect(margin, y - 12, 515, 22, 'F');
    }
    doc.setTextColor(20, 22, 26);
    doc.text(item.materialName.slice(0, 30), margin + 8, y);
    doc.text(item.brand.slice(0, 16), margin + 175, y);
    doc.text((item.gradeOrSize || '-').slice(0, 18), margin + 265, y);
    doc.text(item.unit.slice(0, 12), margin + 365, y);
    const rateText =
      item.currentPriceInr !== null && item.currentPriceInr !== undefined
        ? `INR ${formatIndianNumber(item.currentPriceInr)}`
        : item.priceDisplay || 'Contact for Price';
    doc.text(rateText.slice(0, 18), margin + 430, y);
    y += 24;
  });

  y += 16;
  doc.setFontSize(8.5);
  doc.setTextColor(100, 100, 108);
  doc.text('Rates are subject to market confirmation, project scope, and site delivery conditions in Lucknow.', margin, y);

  doc.save('Sai-Vandan-Construction-Material-Price-List.pdf');
}
