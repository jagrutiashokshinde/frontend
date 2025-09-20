// src/app/merchant/add-product/add-product.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../services/product.service';
@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
  product: Product = {
    name: '',
    description: '',
    price: 0,
    quantity: 0,
    category: ''
  };

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categoryFilter = '';
  message = '';
  errorMessage = '';
  merchantUserId = 123; // Ideally from AuthService

  constructor(private productService: ProductService) {
    this.loadAllProducts();
  }

  onSubmit() {
    if (
      this.product.name &&
      this.product.description &&
      this.product.price > 0 &&
      this.product.quantity > 0 &&
      this.product.category
    ) {
      const productToAdd = { ...this.product, userId: this.merchantUserId };

      this.productService.addProduct(productToAdd).subscribe({
        next: () => {
          this.message = 'Product added successfully!';
          this.errorMessage = '';
          this.product = { name: '', description: '', price: 0, quantity: 0, category: '' };
          this.loadAllProducts();
        },
        error: (error) => {
          this.errorMessage = 'Failed to add product.';
          this.message = '';
          console.error('Add Product Error:', error);
        }
      });
    } else {
      this.errorMessage = 'Please fill all fields correctly.';
      this.message = '';
    }
  }

  loadAllProducts() {
    this.productService.getAllProducts().subscribe({
      next: data => {
        this.products = data;
        this.filteredProducts = data;
      },
      error: () => {
        this.errorMessage = 'Failed to load products';
      }
    });
  }

  filterByCategory() {
    if (!this.categoryFilter.trim()) {
      this.filteredProducts = this.products;
      return;
    }
    this.productService.getProductsByCategory(this.categoryFilter).subscribe({
      next: data => {
        this.filteredProducts = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Category not found or failed to load';
      }
    });
  }

  resetCategoryFilter() {
    if (!this.product.category.trim()) {
      this.errorMessage = 'Please enter a category before resetting.';
      return;
    }
    this.categoryFilter = this.product.category;
    this.productService.getProductsByCategory(this.categoryFilter).subscribe({
      next: data => {
        this.filteredProducts = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Failed to reload products for given category.';
      }
    });
  }

  updateProduct(product: Product) {
    if (product.userId !== this.merchantUserId) {
      this.errorMessage = "You can only update your own products.";
      this.message = '';
      return;
    }
    if (!product.id) return;

    this.productService.updateProduct(product.id, product).subscribe({
      next: () => {
        this.message = 'Product updated successfully.';
        this.errorMessage = '';
        this.loadAllProducts();
      },
      error: () => {
        this.errorMessage = 'Failed to update product.';
        this.message = '';
      }
    });
  }

  deleteProduct(productId?: number, userId?: number) {
    if (userId !== this.merchantUserId) {
      this.errorMessage = "You can only delete your own products.";
      this.message = '';
      return;
    }
    if (!productId) return;

    this.productService.deleteProduct(productId).subscribe({
      next: () => {
        this.message = 'Product deleted successfully.';
        this.errorMessage = '';
        this.loadAllProducts();
      },
      error: () => {
        this.errorMessage = 'Failed to delete product.';
        this.message = '';
      }
    });
  }
}
