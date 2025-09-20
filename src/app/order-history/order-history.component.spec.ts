import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderHistoryComponent } from './order-history.component';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

fdescribe('OrderHistoryComponent', () => {
  let component: OrderHistoryComponent;
  let fixture: ComponentFixture<OrderHistoryComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        OrderHistoryComponent, // standalone component
        HttpClientTestingModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(OrderHistoryComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch all orders', () => {
    component.displayAllOrders();

    const req = httpMock.expectOne('http://localhost:8084/orders/get/user');
    expect(req.request.method).toBe('GET');

    const mockOrders = [
      {
        id: 101,
        userId: 34,
        totalAmount: 1500,
        orderDate: '2025-06-10',
        items: [
          { id: 1, productId: 10, productName: 'Product A', quantity: 2, price: 500 },
          { id: 2, productId: 11, productName: 'Product B', quantity: 1, price: 500 }
        ]
      }
    ];

    req.flush(mockOrders);

    expect(component.orders.length).toBe(1);
    expect(component.orders[0].id).toBe(101);
    expect(component.showSearchResult).toBeFalse();
  });

  it('should search by order ID and set result', () => {
    component.orderIdSearch = '101';
    component.searchByOrderId();

    const req = httpMock.expectOne('http://localhost:8084/orders/get/order/101');
    expect(req.request.method).toBe('GET');

    const mockResponse = {
      order: {
        id: 101,
        userId: 34,
        totalAmount: 1500,
        orderDate: '2025-06-10',
        items: [
          { id: 1, productId: 10, productName: 'Product A', quantity: 2, price: 500 }
        ]
      }
    };

    req.flush(mockResponse);

    expect(component.searchResult?.id).toBe(101);
    expect(component.showSearchResult).toBeTrue();
    expect(component.orders.length).toBe(0);
  });

  it('should handle no order found in search', () => {
    spyOn(window, 'alert');
    component.orderIdSearch = '999';
    component.searchByOrderId();

    const req = httpMock.expectOne('http://localhost:8084/orders/get/order/999');
    req.flush({}, { status: 404, statusText: 'Not Found' });

    expect(component.searchResult).toBeNull();
    expect(component.showSearchResult).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('No order found with ID 999');
  });

  // it('should delete an order with confirmation', () => {
  //   spyOn(window, 'confirm').and.returnValue(true);
  //   spyOn(window, 'alert');
  //   component.showSearchResult = false;

  //   component.deleteOrder(101);

  //   const req = httpMock.expectOne('http://localhost:8084/orders/delete/101');
  //   expect(req.request.method).toBe('DELETE');

  //   req.flush({});

  //   expect(window.alert).toHaveBeenCalledWith('Order #101 deleted successfully.');
  // });

  it('should not delete if user cancels confirmation', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    component.deleteOrder(101);

    httpMock.expectNone('http://localhost:8084/orders/delete/101');
  });

  it('should alert on delete failure', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    spyOn(window, 'alert');

    component.deleteOrder(101);

    const req = httpMock.expectOne('http://localhost:8084/orders/delete/101');
    req.flush({}, { status: 500, statusText: 'Server Error' });

    expect(window.alert).toHaveBeenCalledWith('Failed to delete order #101.');
  });
});
