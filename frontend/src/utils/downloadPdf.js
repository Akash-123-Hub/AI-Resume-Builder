export async function downloadResumePdf(element, filename = 'resume.pdf') {
  if (!element) return;

  const { default: html2pdf } = await import('html2pdf.js');

  const opt = {
    margin: [0.4, 0.4, 0.4, 0.4],
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
    },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  };

  await html2pdf().set(opt).from(element).save();
}
