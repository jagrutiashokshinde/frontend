import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  userId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = 'http://localhost:8082/products';
  private categoryUrl = 'http://localhost:8080/products';

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/getAll`);
  }

  getMyProducts(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get(`${this.baseUrl}/my-products`, { headers });
  }

 getProductsByCategory(category: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/category/${category}`);
}

  addProduct(product: Product): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.post(`${this.baseUrl}/add`, product, { headers });
  }

  updateProduct(productId: number, product: Product): Observable<any> {
    return this.http.put(`${this.baseUrl}/update/${productId}`, product);
  }

  deleteProduct(productId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${productId}`);
  }
  getProductById(id: number): Observable<any> {
  return this.http.get(`http://localhost:8082/products/get/${id}`);
}
searchProductsByName(name: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/search/${name}`);
}


}
