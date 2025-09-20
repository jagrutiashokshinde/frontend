import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';
import { PaymentService } from '../../../services/payment.service';
import { ReceiptService, ReceiptData } from '../../../services/receipt.service';
import { AuthService } from '../../../services/auth.service';
import { HttpClientModule } from '@angular/common/http';
declare var Razorpay: any;

interface CartItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  totalPrice: number;
}

interface OrderResponse {
  id: number; // or change to `string` if backend returns a string ID
  [key: string]: any;
}

@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './place-order.component.html',
  styleUrls: ['./place-order.component.css']
})
export class PlaceOrderComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  phoneNumber: string = '';
  address: string = '';
  paymentMode: string = 'UPI';

  isSingleItemOrder: boolean = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private paymentService: PaymentService,
    private receiptService: ReceiptService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.isSingleItemOrder = params['type'] === 'single';
      
      if (this.isSingleItemOrder) {
        const singleItemData = localStorage.getItem('singleItemOrder');
        if (singleItemData) {
          const orderData = JSON.parse(singleItemData);
          this.cartItems = orderData.items;
          this.totalPrice = orderData.totalPrice;
        }
      } else {
        this.cartService.getCartItems().subscribe({
          next: (items) => {
            this.cartItems = items.data;
            this.calculateTotal();
          },
          error: (err) =>
            console.error('❌ Error fetching cart items in order page:', err)
        });
      }
    });
  }

  calculateTotal(): void {
    this.totalPrice = this.cartItems.reduce(
      (sum: number, item: CartItem) => sum + item.totalPrice,
      0
    );
  }

  placeOrder(): void {
    if (!this.cartItems || this.cartItems.length === 0) {
      alert('🛒 Your cart is empty. You are not able to place an order.');
      return;
    }

    const orderItems = this.cartItems.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.price,
      productName: item.productName
    }));

    const orderRequest = {
      phone: this.phoneNumber,
      address: this.address,
      paymentMode: this.paymentMode,
      items: orderItems
    };

    console.log('📦 Sending order request:', orderRequest);

    this.orderService.placeOrder(orderRequest).subscribe({
      next: (orderRes: any) => {
        const orderId = orderRes.order?.id;

        if (!orderId) {
          alert('❌ Invalid order ID returned. Cannot proceed with payment.');
          return;
        }

        this.paymentService.createPaymentOrder(orderId).subscribe({
          next: (paymentRes) => {
            const options = {
              key: 'rzp_test_PgGnTQsPl4QAPg', // Replace with your Razorpay Key
              amount: paymentRes.amount * 100, // amount in paise
              currency: 'INR',
              name: 'E-Shopping Zone',
              description: 'Order Payment',
              order_id: paymentRes.razorpayOrderId,
              handler: (response: any) => {
                this.paymentService.completePayment(
                  response.razorpay_order_id,
                  response.razorpay_payment_id
                ).subscribe({
                  next: () => {
                    this.generateReceipt(orderId, orderRequest);
                    alert('✅ Payment successful and order placed! Receipt downloaded.');
                    
                    if (this.isSingleItemOrder) {
                      localStorage.removeItem('singleItemOrder');
                    } else {
                      this.cartService.clearCart().subscribe();
                    }
                    
                    this.router.navigate(['/customer']);
                  },
                  error: () => alert('⚠️ Payment recorded but server error occurred.')
                });
              },
              prefill: {
                name: 'Customer',
                email: '',
                contact: this.phoneNumber
              },
              theme: {
                color: '#3399cc'
              }
            };

            const rzp = new Razorpay(options);
            rzp.open();
          },
          error: () => {
            alert('❌ Failed to initiate payment.');
          }
        });
      },
      error: (err) => {
        console.error('❌ Failed to place order (backend error):', err);
        alert('Order placement failed. Please try again.');
      }
    });
  }

  private generateReceipt(orderId: number, orderRequest: any): void {
    const currentUser = this.authService.getCurrentUser();
    const receiptData: ReceiptData = {
      orderId: orderId,
      customerName: currentUser?.name || 'Customer',
      phone: orderRequest.phone,
      address: orderRequest.address,
      paymentMode: orderRequest.paymentMode,
      totalAmount: this.totalPrice,
      orderDate: new Date().toLocaleString(),
      items: this.cartItems.map(item => ({
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
        totalPrice: item.totalPrice
      }))
    };
    
    this.receiptService.generateReceipt(receiptData);
  }
}
