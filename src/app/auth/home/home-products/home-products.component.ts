import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-home-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home-products.component.html',
  styleUrls: ['./home-products.component.css']
})
export class HomeProductsComponent implements OnInit {
  products: any[] = [];
  paginatedProducts: any[] = [];
  errorMessage = '';
  categorySearch: string = '';
  nameSearch: string = '';
  categories: string[] = ['Electronics', 'Books', 'Fashion', 'Appliances', 'Furniture', 'Fitness', 'Beauty', 'Grocery'];
  Math = Math;
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 4;
  totalPages = 0;

  constructor(private productService: ProductService, private cartService: CartService) {}

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.categorySearch = '';
    this.nameSearch = '';
    this.productService.getAllProducts().subscribe({
      next: (res: any) => {
        this.products = res.data || res;
        this.products.forEach(p => {
          p.showAddForm = false;
        });
        this.errorMessage = '';
        this.updatePagination();
      },
      error: () => {
        this.errorMessage = 'Failed to load products';
      }
    });
  }

  searchByProductName(): void {
    const trimmedName = this.nameSearch.trim();
    if (!trimmedName) {
      this.loadAllProducts();
      return;
    }

    this.productService.searchProductsByName(trimmedName).subscribe({
      next: (res: any) => {
        this.products = res.data || res;
        this.products.forEach(p => {
          p.showAddForm = false;
        });
        this.errorMessage = '';
        this.updatePagination();
      },
      error: () => {
        this.products = [];
        this.errorMessage = 'No products found with this name.';
        this.updatePagination();
      }
    });
  }

  filterByCategory(category: string): void {
    this.categorySearch = category;
    this.nameSearch = '';
    this.productService.getProductsByCategory(category).subscribe({
      next: (res: any) => {
        this.products = res.data || res;
        this.products.forEach(p => {
          p.showAddForm = false;
        });
        this.errorMessage = '';
        this.updatePagination();
      },
      error: () => {
        this.products = [];
        this.errorMessage = 'No products found in this category.';
        this.updatePagination();
      }
    });
  }

  onCategoryChange(): void {
    if (this.categorySearch) {
      this.filterByCategory(this.categorySearch);
    } else {
      this.loadAllProducts();
    }
  }

  updatePagination(): void {
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.products.length / this.itemsPerPage);
    this.updatePaginatedProducts();
  }

  updatePaginatedProducts(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.products.slice(startIndex, endIndex);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedProducts();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedProducts();
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePaginatedProducts();
  }

  getPageNumbers(): number[] {
    const pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  getImage(product: any): string {
    const name = (product.name || '').toLowerCase();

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

  showAddToCartForm(product: any) {
    product.showAddForm = true;
    product.userQuantity = 1;
  }

  cancelAddToCart(product: any) {
    product.showAddForm = false;
    product.userQuantity = 1;
  }

  submitAddToCart(product: any) {
    const qty = product.userQuantity;

    if (!qty || qty < 1) {
      alert('Please enter a valid quantity (1 or more).');
      return;
    }

    if (qty > product.quantity) {
      alert(`Quantity exceeds available stock. Available quantity: ${product.quantity}`);
      return;
    }

    const payload = {
      productId: product.id,
      quantity: qty
    };

    this.cartService.addToCart(payload).subscribe({
      next: () => {
        alert('Product added to cart successfully!');
        product.showAddForm = false;
        product.userQuantity = 1;
      },
      error: () => {
        alert('Failed to add product to cart. Please try again.');
      }
    });
  }
}
