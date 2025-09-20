import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);
  private router = inject(Router);
  private http = inject(HttpClient);

  cartItems: any[] = [];
  totalPrice: number = 0;
  showSummary: boolean = false;

  phoneNumber: string = '';
  address: string = '';
  paymentMode: string = 'COD';

  ngOnInit(): void {
    this.fetchCartItems();
  }

  fetchCartItems(): void {
    this.cartService.getCartItems().subscribe({
      next: (res) => {
        console.log('Cart items response:', res);
        this.cartItems = res.data.map((item: any) => ({
          ...item,
          imageUrl: this.getImage(item)
        }));
        console.log('Processed cart items:', this.cartItems);
        this.calculateTotal();
      },
      error: (err) => console.error('❌ Failed to fetch cart items:', err)
    });
  }

  calculateTotal(): void {
    this.totalPrice = this.cartItems.reduce(
      (sum, item) => sum + item.totalPrice,
      0
    );
  }

  removeItem(itemId: number): void {
    this.cartService.removeItemFromCart(itemId).subscribe({
      next: () => {
        this.fetchCartItems();
      },
      error: (err) => {
        console.error('Error removing item:', err);
        alert('Failed to remove item from cart. Please try again.');
      }
    });
  }

  updateQuantity(cartId: number, newQuantity: number): void {
    if (newQuantity < 1) return;
    
    this.cartService.updateQuantity(cartId, newQuantity).subscribe({
      next: () => {
        this.fetchCartItems();
      },
      error: (err) => {
        console.error('Error updating quantity:', err);
        alert('Failed to update quantity. Please try again.');
      }
    });
  }

  increaseQuantity(item: any): void {
    this.updateQuantity(item.cartId, item.quantity + 1);
  }

  decreaseQuantity(item: any): void {
    if (item.quantity > 1) {
      this.updateQuantity(item.cartId, item.quantity - 1);
    }
  }

  getSubtotal(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getSavings(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.price * 0.2 * item.quantity), 0);
  }



  proceedToPayment(): void {
    if (this.cartItems.length === 0) {
      alert('🛒 Your cart is empty. Please add items before proceeding to order.');
      return;
    }
    this.router.navigate(['/customer/place-order']);
  }

  proceedToPaymentForItem(item: any): void {
    const orderItems = [{
      productId: item.productId,
      quantity: item.quantity,
      price: item.price,
      productName: item.productName
    }];
    
    localStorage.setItem('singleItemOrder', JSON.stringify({
      items: orderItems,
      totalPrice: item.totalPrice
    }));
    
    this.router.navigate(['/customer/place-order'], { queryParams: { type: 'single' } });
  }

  makePayment(): void {
    alert(`✅ Payment successful!\n📞 Phone: ${this.phoneNumber}\n🏠 Address: ${this.address}\n💳 Mode: ${this.paymentMode}\n💰 Total: ₹${this.totalPrice}`);
    this.cartService.clearCart().subscribe({
      next: () => {
        this.cartItems = [];
        this.totalPrice = 0;
        this.showSummary = false;
      },
      error: (err) => console.error('❌ Error clearing cart:', err)
    });
  }

  getImage(product: any): string {
    const name = (product.productName || '').toLowerCase();

    if (name.includes('iphone')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc-5MjSlJcjyFrr5LjkzSLbybo1tOEzsuRnA&s';
    } else if (name.includes('laptop')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKyDzFwO2giOr7CG5W9rn8YvP-WxINclwg0w&s';
    } else if (name.includes('atomic habits')) {
      return 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg';
    } else if (name.includes('washing machine')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7RjbPOh5Hq6KDhBSxfRi0eEIu8YQBnkMWgg&s';
    } else if (name.includes('sony bravia')) {
      return 'https://m.media-amazon.com/images/I/81+jNVOUsJL._SL1500_.jpg';
    } else if (name.includes('nike')) {
      return 'https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/401b49a8-d6de-4b6a-bf69-3a63ef1d88ce/air-zoom-pegasus-40-road-running-shoes-ZXWDfz.png';
    } else if (name.includes('shampoo')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ3PqD4d8Ve0pWViCqkYBOVRy6xF_GFPiSxQ&s';
    } else if (name.includes('airdopes') || name.includes('boat')) {
      return 'https://m.media-amazon.com/images/I/61KNJav3S9L._SL1500_.jpg';
    } else if (name.includes('study table')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtdlk3dKVPY46Bgw6zRk9julhoqZdyftQv-A&s';
    } else if (name.includes('fridge')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbCLQWFBMORscg-xH2n01P1R3gTfc1qrOCmw&s';
    } else if (name.includes('vacuum cleaner')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMtsLlme9Z7ChrQa9KuaGQQwI59bjHK_bnrw&s';
    } else if (name.includes('book')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWDGN9ve8sPkIoVGQXxV31UxfYe8URbSc4bA&s';
    } else if (name.includes('bathtub')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJbgvOJVrwIXJuVictWfdLZf8OFY7aXVI-8g&s';
    } else if (name.includes('pen')) {
      return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKoCiJtMN_oQMp2QNCy-qsD3-wxTbbTG6nw&s';
    } else {
      return 'https://via.placeholder.com/250x200.png?text=Product+Image';
    }
  }
}