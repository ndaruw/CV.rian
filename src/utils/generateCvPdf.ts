import { jsPDF } from 'jspdf';
import { PERSONAL_INFO, PRINCIPLES_DATA } from '../data/portfolioData';

async function loadSquarePortraitDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    const timeoutId = window.setTimeout(() => {
      resolve(null);
    }, 5000);

    img.onload = () => {
      window.clearTimeout(timeoutId);
      try {
        const size = 480;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        const minDim = Math.min(img.naturalWidth, img.naturalHeight);
        const sx = (img.naturalWidth - minDim) / 2;
        // Bias crop slightly toward the top so head and shoulders remain well framed
        const sy = Math.min(img.naturalHeight - minDim, Math.max(0, (img.naturalHeight - minDim) * 0.15));

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

        resolve(canvas.toDataURL('image/jpeg', 0.92));
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => {
      window.clearTimeout(timeoutId);
      resolve(null);
    };

    img.src = src;
  });
}

export async function generateCvPdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  // Colors matching the portfolio theme
  const NAVY: [number, number, number] = [11, 25, 44]; // #0B192C
  const CORAL: [number, number, number] = [255, 75, 62]; // #FF4B3E
  const SLATE_DARK: [number, number, number] = [30, 41, 59]; // #1E293B
  const SLATE_BODY: [number, number, number] = [71, 85, 105]; // #475569
  const SLATE_MUTED: [number, number, number] = [100, 116, 139]; // #64748B
  const BORDER: [number, number, number] = [226, 232, 240]; // #E2E8F0
  const SURFACE: [number, number, number] = [248, 249, 250]; // #F8F9FA

  // Top Coral Accent Stripe
  doc.setFillColor(...CORAL);
  doc.rect(0, 0, pageWidth, 2.5, 'F');

  // Header Section with Portrait Photo
  const photoSize = 36;
  const headerTop = 20;
  const portraitDataUrl = await loadSquarePortraitDataUrl(PERSONAL_INFO.photoUrl);

  if (portraitDataUrl) {
    doc.addImage(portraitDataUrl, 'JPEG', margin, headerTop, photoSize, photoSize);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.4);
    doc.rect(margin, headerTop, photoSize, photoSize, 'S');
  } else {
    // Clean monogram fallback if image fails to load
    doc.setFillColor(...NAVY);
    doc.roundedRect(margin, headerTop, photoSize, photoSize, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.text('R.', margin + photoSize / 2, headerTop + photoSize / 2 + 3, { align: 'center' });
  }

  // Header Identity Text (Right of Portrait)
  const textX = margin + photoSize + 10;
  const headerTextWidth = pageWidth - margin - textX;

  doc.setTextColor(...CORAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('CURRICULUM VITAE', textX, headerTop + 5);

  doc.setTextColor(...NAVY);
  doc.setFont('times', 'bold');
  doc.setFontSize(23);
  doc.text(PERSONAL_INFO.name, textX, headerTop + 14.5);

  doc.setTextColor(...SLATE_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(`${PERSONAL_INFO.role}  ·  ${PERSONAL_INFO.major}`, textX, headerTop + 21.5);

  doc.setTextColor(...SLATE_BODY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(PERSONAL_INFO.university, textX, headerTop + 27);

  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const contactLine = `${PERSONAL_INFO.location} (WIB)  ·  ${PERSONAL_INFO.email}`;
  const wrappedContact = doc.splitTextToSize(contactLine, headerTextWidth);
  doc.text(wrappedContact, textX, headerTop + 34);

  // Header Hairline Divider
  let cursorY = headerTop + photoSize + 11;
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.35);
  doc.line(margin, cursorY, pageWidth - margin, cursorY);

  // Section 1: Profil & Filosofi
  cursorY += 12;
  doc.setTextColor(...CORAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('FILOSOFI & LATAR BELAKANG', margin, cursorY);

  cursorY += 6.5;
  doc.setTextColor(...NAVY);
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.text('Tentang Saya', margin, cursorY);

  cursorY += 7.5;
  doc.setTextColor(...SLATE_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  const introLines = doc.splitTextToSize(PERSONAL_INFO.aboutIntro, contentWidth);
  doc.text(introLines, margin, cursorY);
  cursorY += introLines.length * 5.2 + 3;

  doc.setTextColor(...SLATE_BODY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const philosophyLines = doc.splitTextToSize(PERSONAL_INFO.philosophy, contentWidth);
  doc.text(philosophyLines, margin, cursorY);
  cursorY += philosophyLines.length * 5 + 2.5;

  const goalLines = doc.splitTextToSize(PERSONAL_INFO.heroBio, contentWidth);
  doc.text(goalLines, margin, cursorY);
  cursorY += goalLines.length * 5 + 10;

  // Section 2: Pendidikan
  doc.setTextColor(...CORAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PENDIDIKAN', margin, cursorY);

  cursorY += 5;
  const eduCardHeight = 25;
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, cursorY, contentWidth, eduCardHeight, 2.5, 2.5, 'FD');

  doc.setTextColor(...NAVY);
  doc.setFont('times', 'bold');
  doc.setFontSize(12.5);
  doc.text(PERSONAL_INFO.university, margin + 6, cursorY + 9);

  doc.setTextColor(...SLATE_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(PERSONAL_INFO.major, margin + 6, cursorY + 15.5);

  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.text(`${PERSONAL_INFO.location}  ·  Status: Mahasiswa Aktif`, margin + 6, cursorY + 20.5);

  cursorY += eduCardHeight + 13;

  // Section 3: Prinsip Utama (3-column minimalist grid matching website)
  doc.setTextColor(...CORAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PRINSIP UTAMA', margin, cursorY);

  cursorY += 5;
  const gap = 5;
  const cardWidth = (contentWidth - gap * 2) / 3;
  const cardHeight = 34;

  PRINCIPLES_DATA.forEach((item, idx) => {
    const cardX = margin + idx * (cardWidth + gap);
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(cardX, cursorY, cardWidth, cardHeight, 2.5, 2.5, 'FD');

    doc.setTextColor(...CORAL);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(`0${idx + 1}.`, cardX + 4.5, cursorY + 7);

    doc.setTextColor(...NAVY);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(item.title, cardX + 4.5, cursorY + 13.5);

    doc.setTextColor(...SLATE_BODY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const descLines = doc.splitTextToSize(item.desc, cardWidth - 9);
    doc.text(descLines, cardX + 4.5, cursorY + 19.5);
  });

  cursorY += cardHeight + 14;

  // Section 4: Kontak & Tautan
  doc.setTextColor(...CORAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('KONTAK & KONEKSI', margin, cursorY);

  cursorY += 5;
  const contactBoxHeight = 30;
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(margin, cursorY, contentWidth, contactBoxHeight, 2.5, 2.5, 'FD');

  const colLeftX = margin + 6;
  const colRightX = margin + contentWidth / 2 + 4;

  // Left contact column
  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('EMAIL', colLeftX, cursorY + 7.5);
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.textWithLink(PERSONAL_INFO.email, colLeftX, cursorY + 12.5, {
    url: `mailto:${PERSONAL_INFO.email}`
  });

  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('LOKASI & ZONA WAKTU', colLeftX, cursorY + 19.5);
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`${PERSONAL_INFO.location} (WIB)`, colLeftX, cursorY + 24.5);

  // Right contact column
  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('GITHUB', colRightX, cursorY + 7.5);
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.textWithLink(PERSONAL_INFO.github.replace('https://', ''), colRightX, cursorY + 12.5, {
    url: PERSONAL_INFO.github
  });

  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('INSTAGRAM', colRightX, cursorY + 19.5);
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.textWithLink(`instagram.com/${PERSONAL_INFO.instagramHandle.replace('@', '')}`, colRightX, cursorY + 24.5, {
    url: PERSONAL_INFO.instagram
  });

  // Footer
  const footerY = pageHeight - 16;
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5);

  doc.setTextColor(...SLATE_MUTED);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`${PERSONAL_INFO.name} — Curriculum Vitae`, margin, footerY);
  doc.text('Cilacap, Jawa Tengah', pageWidth - margin, footerY, { align: 'right' });

  const safeFileName = `CV_${PERSONAL_INFO.name.replace(/\s+/g, '_')}.pdf`;
  doc.save(safeFileName);
}
