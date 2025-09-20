import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SeeProductsComponent } from '../../dashboard/customer/see-products/see-products.component';
import { HomeProductsComponent } from './home-products/home-products.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,HomeProductsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(private router: Router) {}

}
