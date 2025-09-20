import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private baseUrl = 'http://localhost:8085/payment'; // Update to API Gateway if needed

  constructor(private http: HttpClient) {}

  // ✅ Create Payment Order
  createPaymentOrder(orderId: number): Observable<any> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const body = {
      orderId,
      currency: 'INR',
      receipt: 'receipt#' + orderId
    };
    return this.http.post(`${this.baseUrl}/create`, body, { headers });
  }

  // ✅ Complete Payment
  completePayment(razorpayOrderId: string, razorpayPaymentId: string): Observable<any> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const params = new HttpParams()
      .set('razorpayOrderId', razorpayOrderId)
      .set('razorpayPaymentId', razorpayPaymentId);

    return this.http.post(`${this.baseUrl}/complete`, null, {
      headers,
      params
    });
  }
}
