import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';

export interface ReceiptData {
  orderId: number;
  customerName: string;
  phone: string;
  address: string;
  paymentMode: string;
  totalAmount: number;
  orderDate: string;
  items: {
    productName: string;
    quantity: number;
    price: number;
    totalPrice: number;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class ReceiptService {

  generateReceipt(receiptData: ReceiptData): void {
    const pdf = new jsPDF();
    
    // Header
    pdf.setFontSize(20);
    pdf.text('E-Shopping Zone', 105, 20, { align: 'center' });
    pdf.setFontSize(16);
    pdf.text('Payment Receipt', 105, 30, { align: 'center' });
    
    // Receipt details
    pdf.setFontSize(12);
    let yPos = 50;
    
    pdf.text(`Order ID: ${receiptData.orderId}`, 20, yPos);
    yPos += 10;
    pdf.text(`Date: ${receiptData.orderDate}`, 20, yPos);
    yPos += 10;
    pdf.text(`Customer: ${receiptData.customerName}`, 20, yPos);
    yPos += 10;
    pdf.text(`Phone: ${receiptData.phone}`, 20, yPos);
    yPos += 10;
    pdf.text(`Address: ${receiptData.address}`, 20, yPos);
    yPos += 10;
    pdf.text(`Payment Mode: ${receiptData.paymentMode}`, 20, yPos);
    yPos += 20;
    
    // Items table header
    pdf.text('Items:', 20, yPos);
    yPos += 10;
    pdf.text('Product', 20, yPos);
    pdf.text('Qty', 100, yPos);
    pdf.text('Price', 130, yPos);
    pdf.text('Total', 160, yPos);
    yPos += 5;
    pdf.line(20, yPos, 190, yPos);
    yPos += 10;
    
    // Items
    receiptData.items.forEach(item => {
      pdf.text(item.productName, 20, yPos);
      pdf.text(item.quantity.toString(), 100, yPos);
      pdf.text(`₹${item.price}`, 130, yPos);
      pdf.text(`₹${item.totalPrice}`, 160, yPos);
      yPos += 10;
    });
    
    // Total
    yPos += 10;
    pdf.line(20, yPos, 190, yPos);
    yPos += 10;
    pdf.setFontSize(14);
    pdf.text(`Total Amount: ₹${receiptData.totalAmount}`, 20, yPos);
    
    // Footer
    yPos += 30;
    pdf.setFontSize(10);
    pdf.text('Thank you for shopping with E-Shopping Zone!', 105, yPos, { align: 'center' });
    
    // Download
    pdf.save(`receipt-${receiptData.orderId}.pdf`);
  }
}