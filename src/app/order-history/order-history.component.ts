import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../services/order.service';
import { Order } from '../services/order.service';
import { ReceiptService, ReceiptData } from '../services/receipt.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-order-history',
  standalone: true,
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css'],
  imports: [FormsModule, CommonModule]
})
export class OrderHistoryComponent {
  orders: Order[] = [];
  orderIdSearch: string = '';
  searchResult: Order | null = null;
  showSearchResult: boolean = false;

  constructor(
    private orderService: OrderService,
    private receiptService: ReceiptService,
    private authService: AuthService
  ) {}

  // ✅ Display all orders for the logged-in user
  displayAllOrders(): void {
    this.orderService.getAllOrdersForUser().subscribe({
      next: (res) => {
        this.orders = res;
        this.showSearchResult = false;
      },
      error: () => {
        alert('Failed to load order history.');
      }
    });
  }

  // ✅ Search by Order ID
  searchByOrderId(): void {
    const orderId = this.orderIdSearch.trim();
    if (!orderId) return;

    const parsedId = Number(orderId);
    this.orderService.getOrderById(parsedId).subscribe({
      next: (res) => {
        if (res && res.order) {
          this.searchResult = res.order;
          this.showSearchResult = true;
          this.orders = [];
        } else {
          this.searchResult = null;
          this.showSearchResult = false;
          alert("No order found.");
        }
      },
      error: () => {
        this.searchResult = null;
        this.showSearchResult = false;
        alert(`No order found with ID ${orderId}`);
      }
    });
  }

  // ✅ Delete order
  deleteOrder(orderId: number): void {
    const confirmDelete = confirm(`Are you sure you want to delete order #${orderId}?`);
    if (!confirmDelete) return;

    this.orderService.deleteOrder(orderId).subscribe({
      next: () => {
        alert(`Order #${orderId} deleted successfully.`);
        this.showSearchResult ? this.searchResult = null : this.displayAllOrders();
      },
      error: () => {
        alert(`Failed to delete order #${orderId}.`);
      }
    });
  }

  // ✅ Download receipt for order
  downloadReceipt(order: Order): void {
    const currentUser = this.authService.getCurrentUser();
    const receiptData: ReceiptData = {
      orderId: order.id,
      customerName: currentUser?.name || 'Customer',
      phone: order.phone || 'N/A',
      address: order.address || 'N/A',
      paymentMode: order.paymentMode || 'Online Payment',
      totalAmount: order.totalAmount,
      orderDate: order.orderDate,
      items: order.items.map(item => ({
        productName: item.productName || 'Unknown Product',
        quantity: item.quantity,
        price: item.price,
        totalPrice: item.quantity * item.price
      }))
    };
    
    this.receiptService.generateReceipt(receiptData);
  }
}
