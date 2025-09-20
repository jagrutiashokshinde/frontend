import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { of, throwError } from 'rxjs';
import { By } from '@angular/platform-browser';

describe('LoginComponent UI & Logic', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let mockAuthService: any;
  let routerSpy: any;

  beforeEach(async () => {
    // Mock AuthService
    mockAuthService = {
      login: jasmine.createSpy('login'),
      saveToken: jasmine.createSpy('saveToken'),
      saveUsername: jasmine.createSpy('saveUsername'),
      saveRole: jasmine.createSpy('saveRole')
    };

    // Mock Router
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the login component', () => {
    expect(component).toBeTruthy();
  });

  it('should bind input fields correctly', () => {
    const usernameInput = fixture.debugElement.query(By.css('input[name="username"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[name="password"]')).nativeElement;

    usernameInput.value = 'testuser';
    passwordInput.value = 'password123';
    usernameInput.dispatchEvent(new Event('input'));
    passwordInput.dispatchEvent(new Event('input'));

    expect(component.username).toBe('testuser');
    expect(component.password).toBe('password123');
  });

  it('should disable login button if form is invalid', () => {
    component.username = '';
    component.password = '';
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.disabled).toBeTrue();
  });

  it('should call AuthService.login and navigate on successful login', fakeAsync(() => {
    // Arrange
    const mockToken = 'header.' + btoa(JSON.stringify({ role: 'ROLE_CUSTOMER' })) + '.signature';
    mockAuthService.login.and.returnValue(of({ token: mockToken }));

    component.username = 'customer';
    component.password = 'pass123';
    fixture.detectChanges();

    // Act
    component.onLogin();
    tick();

    // Assert
    expect(mockAuthService.login).toHaveBeenCalledWith({ username: 'customer', password: 'pass123' });
    expect(mockAuthService.saveToken).toHaveBeenCalledWith(mockToken);
    expect(mockAuthService.saveUsername).toHaveBeenCalledWith('customer');
    expect(mockAuthService.saveRole).toHaveBeenCalledWith('CUSTOMER');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/customer']);
  }));

  it('should show alert and not navigate if role is missing in token', fakeAsync(() => {
    spyOn(window, 'alert');
    const mockToken = 'header.' + btoa(JSON.stringify({})) + '.signature';
    mockAuthService.login.and.returnValue(of({ token: mockToken }));

    component.username = 'user';
    component.password = 'pass';
    component.onLogin();
    tick();

    expect(window.alert).toHaveBeenCalledWith('Login succeeded but no role found in token.');
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  }));

  it('should show invalid credentials alert on login failure', fakeAsync(() => {
    spyOn(window, 'alert');
    mockAuthService.login.and.returnValue(throwError(() => new Error('Invalid login')));

    component.username = 'wronguser';
    component.password = 'wrongpass';
    component.onLogin();
    tick();

    expect(window.alert).toHaveBeenCalledWith('Invalid credentials');
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  }));
});
