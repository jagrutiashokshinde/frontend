import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeeProductsComponent } from './see-products/see-products.component';// 🔁 Update this path

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule, RouterModule, SeeProductsComponent],
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {
  username: string = '';

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.username = payload.sub || 'Customer';
      } catch (e) {
        this.username = 'Customer';
      }
    }
  }
}
