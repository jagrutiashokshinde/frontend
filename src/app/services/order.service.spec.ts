import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { OrderService, Order } from './order.service';
import { HttpRequest } from '@angular/common/http';

fdescribe('OrderService', () => {
  let service: OrderService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [OrderService]
    });

    service = TestBed.inject(OrderService);
    httpMock = TestBed.inject(HttpTestingController);

    // Mock token
    localStorage.setItem('token', 'mock-jwt-token');
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should place an order', () => {
    const orderData = { totalAmount: 100, userId: 1, items: [] };
    const mockResponse = { message: 'Order placed successfully' };

    service.placeOrder(orderData).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8084/orders/create');
    expect(req.request.method).toBe('POST');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');
    expect(req.request.body).toEqual(orderData);

    req.flush(mockResponse);
  });

  it('should get all orders', () => {
    const mockOrders: Order[] = [{ id: 1, userId: 2, totalAmount: 500, orderDate: '2025-06-17', items: [] }];

    service.getAllOrders().subscribe(orders => {
      expect(orders.length).toBe(1);
      expect(orders).toEqual(mockOrders);
    });

    const req = httpMock.expectOne('http://localhost:8084/orders/getAll');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');

    req.flush(mockOrders);
  });

  it('should get all orders for the logged-in user', () => {
    const mockOrders: Order[] = [{ id: 2, userId: 1, totalAmount: 200, orderDate: '2025-06-17', items: [] }];

    service.getAllOrdersForUser().subscribe(orders => {
      expect(orders.length).toBe(1);
      expect(orders).toEqual(mockOrders);
    });

    const req = httpMock.expectOne('http://localhost:8084/orders/get/user');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');

    req.flush(mockOrders);
  });

  it('should get a single order by ID', () => {
    const mockOrder: Order = { id: 3, userId: 1, totalAmount: 150, orderDate: '2025-06-17', items: [] };

    service.getOrderById(3).subscribe(response => {
      expect(response.order).toEqual(mockOrder);
    });

    const req = httpMock.expectOne('http://localhost:8084/orders/get/order/3');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');

    req.flush({ order: mockOrder });
  });

  it('should delete an order by ID', () => {
    const orderId = 4;

    service.deleteOrder(orderId).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`http://localhost:8084/orders/delete/${orderId}`);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');

    req.flush({ success: true });
  });
});
