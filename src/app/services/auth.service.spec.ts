import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService, LoginRequest, RegisterRequest } from './auth.service';

fdescribe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear(); // Clear localStorage before each test
  });

  afterEach(() => {
    httpMock.verify(); // Ensure no pending requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call login and return a token', () => {
    const credentials: LoginRequest = { username: 'testuser', password: 'testpass' };
    const mockResponse = { token: 'mock.jwt.token' };

    service.login(credentials).subscribe(response => {
      expect(response.token).toBe('mock.jwt.token');
    });

    const req = httpMock.expectOne('http://localhost:8081/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should call register and return success response', () => {
    const registerData: RegisterRequest = {
      name: 'Test User',
      username: 'testuser',
      password: 'testpass',
      email: 'test@example.com',
      address: 'Test Address',
      role: 'CUSTOMER'
    };

    const mockResponse = { message: 'Registered successfully' };

    service.register(registerData).subscribe(response => {
      expect(response.message).toBe('Registered successfully');
    });

    const req = httpMock.expectOne('http://localhost:8081/api/auth/register');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should save and retrieve token from localStorage', () => {
    const payload = { sub: 'user123', role: 'ROLE_CUSTOMER' };
    const base64Payload = btoa(JSON.stringify(payload));
    const fakeToken = 'header.' + base64Payload + '.signature';

    service.saveToken(fakeToken);

    expect(service.getToken()).toBe(fakeToken);
    expect(service.getRole()).toBe('CUSTOMER');
    expect(service.getUsername()).toBe('user123');
  });

  it('should save and retrieve role and username from decoded token', () => {
    const payload = { sub: 'testuser', role: 'ROLE_CUSTOMER' };
    const fakeToken = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' })) + '.' +
                      btoa(JSON.stringify(payload)) + '.' + 'signature';

    service.saveToken(fakeToken);

    expect(service.getRole()).toBe('CUSTOMER');
    expect(service.getUsername()).toBe('testuser');
  });

  it('should return true if token exists', () => {
    localStorage.setItem('token', 'valid.token');
    expect(service.isLoggedIn()).toBeTrue();
  });

  it('should return false if token does not exist', () => {
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('should remove token, role, and username on logout', () => {
    localStorage.setItem('token', 'token');
    localStorage.setItem('role', 'CUSTOMER');
    localStorage.setItem('username', 'user');

    service.logout();

    expect(service.getToken()).toBeNull();
    expect(service.getRole()).toBeNull();
    expect(service.getUsername()).toBeNull();
  });

  it('should return user from localStorage if available', () => {
    const mockUser = { name: 'John', role: 'ADMIN' };
    localStorage.setItem('user', JSON.stringify(mockUser));

    expect(service.getUser()).toEqual(mockUser);
  });

  it('should return null if no user in localStorage', () => {
    expect(service.getUser()).toBeNull();
  });
});
