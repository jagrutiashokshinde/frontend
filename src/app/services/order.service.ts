import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderItem {
  id: number;
  productId: number;
  productName: string | null;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  orderDate: string;
  phone?: string;
  address?: string;
  paymentMode?: string;
  items: OrderItem[];
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = 'http://localhost:8084/orders';

  constructor(private http: HttpClient) {}

  // 🔐 Get JWT auth headers
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // ✅ Create a new order
  placeOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/create`, orderData, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Get all orders (admin/general)
  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/getAll`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Get all orders for currently logged-in user
  getAllOrdersForUser(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/get/user`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Get single order by ID
  getOrderById(orderId: number): Observable<{ order: Order }> {
    return this.http.get<{ order: Order }>(`${this.baseUrl}/get/order/${orderId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ✅ Delete order by ID
  deleteOrder(orderId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${orderId}`, {
      headers: this.getAuthHeaders()
    });
  }
}
