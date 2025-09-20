import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PaymentService } from './payment.service';
import { HttpRequest } from '@angular/common/http';

fdescribe('PaymentService', () => {
  let service: PaymentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PaymentService]
    });

    service = TestBed.inject(PaymentService);
    httpMock = TestBed.inject(HttpTestingController);

    // Mock token in localStorage
    localStorage.setItem('token', 'mock-jwt-token');
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a payment order', () => {
    const orderId = 123;
    const mockResponse = { id: 'razorpay_order_id', amount: 1000 };

    service.createPaymentOrder(orderId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8085/payment/create');
    expect(req.request.method).toBe('POST');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');
    expect(req.request.body).toEqual({
      orderId: orderId,
      currency: 'INR',
      receipt: 'receipt#123'
    });

    req.flush(mockResponse);
  });

  it('should complete the payment', () => {
    const razorpayOrderId = 'order_ABC123';
    const razorpayPaymentId = 'payment_XYZ456';
    const mockResponse = { status: 'success' };

    service.completePayment(razorpayOrderId, razorpayPaymentId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne((request: HttpRequest<any>) =>
      request.url === 'http://localhost:8085/payment/complete' &&
      request.params.get('razorpayOrderId') === razorpayOrderId &&
      request.params.get('razorpayPaymentId') === razorpayPaymentId
    );

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBeNull();
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');

    req.flush(mockResponse);
  });
});
