import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllOrdersComponent } from './all-orders.component';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';

fdescribe('AllOrdersComponent', () => {
  let component: AllOrdersComponent;
  let fixture: ComponentFixture<AllOrdersComponent>;
  let httpMock: HttpTestingController;

  const mockOrders = [
    {
      id: 1,
      userId: 101,
      totalAmount: 500,
      orderDate: '2025-06-15',
      items: [
        {
          id: 1,
          productId: 10,
          productName: 'iPhone',
          quantity: 1,
          price: 500
        }
      ]
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllOrdersComponent, HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AllOrdersComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create the component', () => {
    fixture.detectChanges();

    // Mock the GET call for fetchAllOrders
    const req = httpMock.expectOne('http://localhost:8084/orders/getAll');
    expect(req.request.method).toBe('GET');
    req.flush(mockOrders);

    expect(component).toBeTruthy();
    expect(component.orders.length).toBe(1);
    expect(component.loading).toBeFalse();
  });

  it('should fetch all orders on init', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8084/orders/getAll');
    expect(req.request.method).toBe('GET');
    req.flush(mockOrders);

    expect(component.orders).toEqual(mockOrders);
    expect(component.loading).toBeFalse();
    expect(component.error).toBe('');
  });

  it('should handle error while fetching orders', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8084/orders/getAll');
    req.flush('Error loading orders', { status: 500, statusText: 'Server Error' });

    expect(component.error).toBe('Failed to fetch orders. Please try again.');
    expect(component.loading).toBeFalse();
  });

  // it('should delete order on confirm', () => {
  //   spyOn(window, 'confirm').and.returnValue(true);
  //   spyOn(window, 'alert');

  //   component.orders = [...mockOrders];
  //   fixture.detectChanges();

  //   component.deleteOrder(1);

  //   const req = httpMock.expectOne('http://localhost:8084/orders/delete/1');
  //   expect(req.request.method).toBe('DELETE');
  //   req.flush({});

  //   expect(component.orders.length).toBe(0);
  //   expect(window.alert).toHaveBeenCalledWith('Order deleted successfully.');
  // });

  // it('should not delete order if user cancels confirm', () => {
  //   spyOn(window, 'confirm').and.returnValue(false);

  //   component.orders = [...mockOrders];
  //   fixture.detectChanges();

  //   component.deleteOrder(1);

  //   // Should NOT make DELETE call
  //   httpMock.expectNone('http://localhost:8084/orders/delete/1');
  //   expect(component.orders.length).toBe(1);
  // });
});
