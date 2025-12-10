import { jsPDF } from 'jspdf';

/**
 * Generate and download an invoice PDF for a donation
 * @param {Object} data - Invoice data
 * @param {string} data.invoiceNumber - Unique invoice number
 * @param {string} data.date - Date of donation
 * @param {string} data.donorName - Name of the donor
 * @param {string} data.donorEmail - Email of the donor
 * @param {string} data.donorPhone - Phone number of the donor (optional)
 * @param {string} data.fundraiserName - Name of the fundraiser
 * @param {number} data.amount - Donation amount
 * @param {string} data.paymentId - Payment ID from Razorpay
 * @param {string} data.message - Optional message from donor
 */
export const generateInvoice = (data) => {
  // Create a new PDF document
  const doc = new jsPDF();
  
  // Set document properties
  doc.setProperties({
    title: `Donation Receipt - ${data.invoiceNumber}`,
    subject: 'Donation Receipt',
    author: 'Temple Fundraiser',
    creator: 'Temple Fundraiser'
  });
  
  // Add header
  doc.setFontSize(22);
  doc.setTextColor(33, 33, 33);
  doc.text('Temple Fundraiser', 105, 20, { align: 'center' });
  
  doc.setFontSize(16);
  doc.setTextColor(100, 100, 100);
  doc.text('Donation Receipt', 105, 30, { align: 'center' });
  
  // Add horizontal line
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(20, 35, 190, 35);
  
  // Add invoice details
  doc.setFontSize(12);
  doc.setTextColor(33, 33, 33);
  doc.text(`Receipt Number: ${data.invoiceNumber}`, 20, 45);
  doc.text(`Date: ${data.date}`, 20, 52);
  doc.text(`Payment ID: ${data.paymentId}`, 20, 59);
  
  // Add donor details
  doc.setFontSize(14);
  doc.text('Donor Information', 20, 75);
  
  doc.setFontSize(12);
  doc.text(`Name: ${data.donorName}`, 20, 85);
  doc.text(`Email: ${data.donorEmail}`, 20, 92);
  if (data.donorPhone) {
    doc.text(`Phone: ${data.donorPhone}`, 20, 99);
  }
  
  // Add donation details
  doc.setFontSize(14);
  doc.text('Donation Details', 20, 115);
  
  doc.setFontSize(12);
  doc.text(`Fundraiser: ${data.fundraiserName}`, 20, 125);
  doc.text(`Amount: ₹${data.amount.toLocaleString('en-IN')}`, 20, 132);
  
  if (data.message) {
    doc.text('Message:', 20, 145);
    doc.setFontSize(10);
    // Wrap text to ensure it fits within the page
    const splitMessage = doc.splitTextToSize(data.message, 150);
    doc.text(splitMessage, 20, 152);
  }
  
  // Add footer
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('Thank you for your generous donation!', 105, 270, { align: 'center' });
  doc.text('Sri Radha Krishna Temple and Cultural Center', 105, 275, { align: 'center' });
  
  // Save the PDF
  doc.save(`donation_receipt_${data.invoiceNumber}.pdf`);
};

export default generateInvoice;