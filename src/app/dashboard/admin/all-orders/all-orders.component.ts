import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../services/order.service';
interface OrderItem {
  id: number;
  productId: number;
  productName: string | null;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  orderDate: string;
  items: OrderItem[];
}

@Component({
  selector: 'app-all-orders',
  templateUrl: './all-orders.component.html',
  styleUrls: ['./all-orders.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule]
})
export class AllOrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = '';

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.fetchAllOrders();
  }

  fetchAllOrders(): void {
    this.orderService.getAllOrders().subscribe({
      next: (response: Order[]) => {
        this.orders = response;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to fetch orders. Please try again.';
        this.loading = false;
      }
    });
  }

  getTotalRevenue(): number {
    return this.orders.reduce((total, order) => total + order.totalAmount, 0);
  }

  loadOrders(): void {
    this.loading = true;
    this.error = '';
    this.fetchAllOrders();
  }
}
