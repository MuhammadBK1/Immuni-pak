import jsPDF from 'jspdf';

export const generateVaccinationCertificate = (vaccination, patientInfo) => {
  const doc = new jsPDF();
  
  // Certificate Header
  doc.setFontSize(20);
  doc.setTextColor(37, 99, 235); // Blue color
  doc.text('VACCINATION CERTIFICATE', 105, 30, { align: 'center' });
  
  // Decorative line
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.5);
  doc.line(20, 35, 190, 35);
  
  // Certificate Body
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text('This is to certify that', 105, 50, { align: 'center' });
  
  // Patient Name
  doc.setFontSize(16);
  doc.setFont(undefined, 'bold');
  doc.text(patientInfo?.name || 'Patient Name', 105, 65, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont(undefined, 'normal');
  
  // Date of Birth
  if (patientInfo?.dateOfBirth) {
    const dob = new Date(patientInfo.dateOfBirth).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    doc.text(`Date of Birth: ${dob}`, 105, 75, { align: 'center' });
  }
  
  // Vaccination Details
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('Has received the following vaccination:', 105, 90, { align: 'center' });
  
  doc.setFontSize(16);
  doc.text(vaccination.name, 105, 105, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont(undefined, 'normal');
  doc.text(vaccination.description || '', 105, 115, { align: 'center' });
  
  // Vaccination Date
  if (vaccination.dateGiven) {
    doc.setFontSize(12);
    doc.text(`Date Administered: ${vaccination.dateGiven}`, 105, 130, { align: 'center' });
  }
  
  // Dose Information
  doc.text(`Dose: ${vaccination.dose}`, 105, 140, { align: 'center' });
  
  // Footer
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('Immuni-Pak Healthcare System', 105, 180, { align: 'center' });
  doc.text('This certificate is generated electronically', 105, 185, { align: 'center' });
  
  // Certificate Number
  const certNumber = `CERT-${Date.now()}-${vaccination.id}`;
  doc.text(`Certificate No: ${certNumber}`, 105, 190, { align: 'center' });
  
  return doc;
};

export const downloadCertificate = (vaccination, patientInfo) => {
  const doc = generateVaccinationCertificate(vaccination, patientInfo);
  const fileName = `Vaccination_Certificate_${vaccination.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`;
  doc.save(fileName);
};

