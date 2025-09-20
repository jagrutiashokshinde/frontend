import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'http://localhost:8083/cart';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken() || ''}`
    });
  }

  // ✅ Get all cart items for the logged-in user
  getCartItems(): Observable<any> {
    return this.http.get(`${this.baseUrl}/items`, { headers: this.getAuthHeaders() });
  }

  // ✅ Add a product to the cart
  addToCart(cartDto: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/add`, cartDto, { headers: this.getAuthHeaders() });
  }

  // ✅ Remove a specific item from the cart
  removeItemFromCart(cartId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/remove/${cartId}`, { headers: this.getAuthHeaders() });
  }

  // ✅ Clear the entire cart
  clearCart(): Observable<any> {
    return this.http.delete(`${this.baseUrl}/clear`, { headers: this.getAuthHeaders() });
  }

  // ✅ Update the quantity of a cart item
  updateQuantity(cartId: number, quantity: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/update/${cartId}`, { quantity }, { headers: this.getAuthHeaders() });
  }
}
