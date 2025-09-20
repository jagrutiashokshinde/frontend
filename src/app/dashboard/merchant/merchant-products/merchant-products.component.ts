import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-merchant-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './merchant-products.component.html',
  styleUrls: ['./merchant-products.component.css']
})
export class MerchantProductsComponent implements OnInit {
  products: any[] = [];
  paginatedProducts: any[] = [];
  errorMessage = '';
  categorySearch: string = '';
  Math = Math;
  
  // Pagination properties
  currentPage = 1;
  itemsPerPage = 4;
  totalPages = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadMerchantProducts();
  }

  loadMerchantProducts() {
    this.productService.getMyProducts().subscribe({
      next: (res) => {
        this.products = res.data.map((product: any) => ({
          ...product,
          showEditForm: false
        }));
        this.errorMessage = '';
        this.updatePagination();
      },
      error: () => {
        this.errorMessage = 'Failed to load your products. Please make sure you are logged in.';
      }
    });
  }

  // searchByCategory(): void {
  //   const trimmedCategory = this.categorySearch.trim();
  //   if (!trimmedCategory) {
  //     this.loadMerchantProducts();
  //     return;
  //   }

  //   this.productService.getProductsByCategory(trimmedCategory).subscribe({
  //     next: (res: any) => {
  //       this.products = res.data.map((product: any) => ({
  //         ...product,
  //         showEditForm: false
  //       }));
  //       this.errorMessage = '';
  //     },
  //     error: () => {
  //       this.errorMessage = 'No products found in this category.';
  //       this.products = [];
  //     }
  //   });
  // }

  getImage(product: any): string {
    const name = (product.name || '').toLowerCase();
    if (name.includes('iphone')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc-5MjSlJcjyFrr5LjkzSLbybo1tOEzsuRnA&s';
    if (name.includes('laptop')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKyDzFwO2giOr7CG5W9rn8YvP-WxINclwg0w&s';
    if (name.includes('atomic habits')) return 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg';
    if (name.includes('washing machine')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7RjbPOh5Hq6KDhBSxfRi0eEIu8YQBnkMWgg&s';
    if (name.includes('sony bravia')) return 'https://m.media-amazon.com/images/I/81+jNVOUsJL._SL1500_.jpg';
    if (name.includes('nike')) return 'https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/401b49a8-d6de-4b6a-bf69-3a63ef1d88ce/air-zoom-pegasus-40-road-running-shoes-ZXWDfz.png';
    if (name.includes('shampoo')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ3PqD4d8Ve0pWViCqkYBOVRy6xF_GFPiSxQ&s';
    if (name.includes('airdopes') || name.includes('boat')) return 'https://m.media-amazon.com/images/I/61KNJav3S9L._SL1500_.jpg';
    if (name.includes('study table')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtdlk3dKVPY46Bgw6zRk9julhoqZdyftQv-A&s';
    if (name.includes('bathtub')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAPJXXTGE9YMsQU521Rlv0UoHWvEWQcOd77g&s';
    if (name.includes('fridge')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbCLQWFBMORscg-xH2n01P1R3gTfc1qrOCmw&s';
    if (name.includes('vacuum cleaner')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMtsLlme9Z7ChrQa9KuaGQQwI59bjHK_bnrw&s';
    if (name.includes('book')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWDGN9ve8sPkIoVGQXxV31UxfYe8URbSc4bA&s';
    if (name.includes('pen')) return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKoCiJtMN_oQMp2QNCy-qsD3-wxTbbTG6nw&s';
    return 'https://via.placeholder.com/250x200.png?text=Product+Image';
  }

  toggleEditForm(product: any) {
    product.showEditForm = true;
  }

  cancelEditForm(product: any) {
    product.showEditForm = false;
  }

  updateProduct(product: any) {
    const updatedProduct = {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: product.quantity,
      category: product.category
    };

    this.productService.updateProduct(product.id, updatedProduct).subscribe({
      next: () => {
        alert('Product updated successfully!');
        product.showEditForm = false;
      },
      error: () => {
        alert('Failed to update product.');
      }
    });
  }

  deleteProduct(product: any) {
    const confirmed = confirm(`Are you sure you want to delete "${product.name}"?`);
    if (!confirmed) return;

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        alert('Product deleted successfully!');
        this.products = this.products.filter(p => p.id !== product.id);
        this.updatePagination();
      },
      error: () => {
        alert('Failed to delete product.');
      }
    });
  }

  // Pagination methods
  updatePagination(): void {
    this.totalPages = Math.ceil(this.products.length / this.itemsPerPage);
    this.updatePaginatedProducts();
  }

  updatePaginatedProducts(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.products.slice(startIndex, endIndex);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePaginatedProducts();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedProducts();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedProducts();
    }
  }

  getPageNumbers(): number[] {
    const pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }
}
