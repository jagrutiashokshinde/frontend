import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReceiptData, ReceiptService } from '../services/receipt.service';

@Component({
  selector: 'app-receipt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './receipt.component.html',
  styleUrls: ['./receipt.component.css']
})
export class ReceiptComponent {
  @Input() receiptData!: ReceiptData;

  constructor(private receiptService: ReceiptService) {}

  downloadPDF(): void {
    this.receiptService.generateReceipt(this.receiptData);
  }
}