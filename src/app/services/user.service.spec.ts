import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { AuthService } from './auth.service';
import { HttpRequest } from '@angular/common/http';

fdescribe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;
  let mockAuthService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    mockAuthService = jasmine.createSpyObj('AuthService', ['getToken']);
    mockAuthService.getToken.and.returnValue('mock-jwt-token');

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        UserService,
        { provide: AuthService, useValue: mockAuthService }
      ]
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Ensure no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all users', () => {
    const dummyUsers = [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }];

    service.getAllUsers().subscribe(users => {
      expect(users.length).toBe(2);
      expect(users).toEqual(dummyUsers);
    });

    const req = httpMock.expectOne('http://localhost:8081/users/getAll');
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-jwt-token');
    req.flush(dummyUsers);
  });

  it('should get user by ID', () => {
    const userId = 1;
    const dummyUser = { id: 1, name: 'John' };

    service.getUserById(userId).subscribe(user => {
      expect(user).toEqual(dummyUser);
    });

    const req = httpMock.expectOne(`http://localhost:8081/users/get/${userId}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyUser);
  });

  it('should delete a user by ID', () => {
    const userId = 1;

    service.deleteUser(userId).subscribe(response => {
      expect(response).toBe('User deleted');
    });

    const req = httpMock.expectOne(`http://localhost:8081/users/delete/${userId}`);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.responseType).toBe('text');
    req.flush('User deleted');
  });

  it('should update user data', () => {
    const userId = 1;
    const updatedData = { name: 'Updated John' };

    service.updateUser(userId, updatedData).subscribe(response => {
      expect(response).toEqual(updatedData);
    });

    const req = httpMock.expectOne(`http://localhost:8081/users/update/${userId}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedData);
    req.flush(updatedData);
  });

  it('should get user details (alias method)', () => {
    const userId = 2;
    const dummyUser = { id: 2, name: 'Jane' };

    service.getUserDetails(userId).subscribe(user => {
      expect(user).toEqual(dummyUser);
    });

    const req = httpMock.expectOne(`http://localhost:8081/users/get/${userId}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyUser);
  });
});
