import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService, Product } from './product.service';
import { HttpRequest } from '@angular/common/http';

fdescribe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const mockToken = 'mock-jwt-token';
  const mockProduct: Product = {
    name: 'Test Product',
    description: 'Test Description',
    price: 100,
    quantity: 10,
    category: 'Electronics',
    userId: 1
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.setItem('token', mockToken);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all products', () => {
    service.getAllProducts().subscribe(products => {
      expect(products).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8082/products/getAll');
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('should get products by category', () => {
    const category = 'Electronics';
    service.getProductsByCategory(category).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne(`http://localhost:8082/products/category/${category}`);
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('should get my products with JWT header', () => {
    service.getMyProducts().subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8082/products/my-products');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
    req.flush([mockProduct]);
  });

  it('should add a product with JWT header', () => {
    service.addProduct(mockProduct).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8082/products/add');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockProduct);
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
    req.flush({ message: 'Product added' });
  });

  it('should update a product', () => {
    service.updateProduct(1, mockProduct).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8082/products/update/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockProduct);
    req.flush({ message: 'Product updated' });
  });

  it('should delete a product', () => {
    service.deleteProduct(1).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8082/products/delete/1');
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Product deleted' });
  });

  it('should get a product by ID', () => {
    service.getProductById(5).subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8082/products/get/5');
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });
});
