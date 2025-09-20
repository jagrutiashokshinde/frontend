import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfileComponent } from './profile.component';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

fdescribe('UserProfileComponent', () => {
  let component: UserProfileComponent;
  let fixture: ComponentFixture<UserProfileComponent>;
  let httpMock: HttpTestingController;

  const mockToken = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' })) + '.' +
    btoa(JSON.stringify({ userId: 1, roles: ['CUSTOMER'] })) + '.' +
    'signature';

  beforeEach(async () => {
    // Set a mock JWT in localStorage before each test
    localStorage.setItem('token', mockToken);

    await TestBed.configureTestingModule({
      imports: [
        UserProfileComponent,    // standalone
        HttpClientTestingModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  // it('should create the component', () => {
  //   fixture.detectChanges();
  //   expect(component).toBeTruthy();
  // });

  it('should extract user ID from token', () => {
    const userId = component.extractUserIdFromToken();
    expect(userId).toBe('1');
  });

  it('should extract user roles from token', () => {
    const roles = component.extractUserRolesFromToken();
    expect(roles).toContain('CUSTOMER');
  });

  it('should create the component', () => {
  fixture.detectChanges();

  const req = httpMock.expectOne('http://localhost:8081/users/get/1');
  req.flush({
    data: {
      id: 1,
      name: 'Dummy',
      email: 'dummy@example.com',
      address: 'Test Address',
      username: 'dummyuser',
      password: '',
      roles: ['CUSTOMER']
    }
  });

  expect(component).toBeTruthy();
});
  it('should update user details successfully', () => {
    // Set dummy user data
    component.userData = {
      id: 1,
      name: 'Updated Name',
      email: 'test@example.com',
      username: 'testuser',
      address: 'Updated Address',
      roles: ['CUSTOMER']
    };

    component.saveChanges();

    const req = httpMock.expectOne('http://localhost:8081/users/update/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.name).toBe('Updated Name');

    req.flush({ success: true });

    expect(component.message).toBe('User updated successfully.');
    expect(component.editable).toBeFalse();
  });

  it('should show error on failed user update', () => {
    component.userData.id = 1;
    component.saveChanges();

    const req = httpMock.expectOne('http://localhost:8081/users/update/1');
    req.flush({}, { status: 500, statusText: 'Server Error' });

    expect(component.error).toBe('Update failed.');
  });

  it('should set error if token is missing', () => {
    localStorage.removeItem('token');
    component.ngOnInit();
    expect(component.error).toBe('User ID not found in token.');
  });

});
