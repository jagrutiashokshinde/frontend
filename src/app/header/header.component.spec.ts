import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

fdescribe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let mockAuthService: any;
  let router: Router;

  beforeEach(async () => {
    mockAuthService = {
      logout: jasmine.createSpy('logout'),
      getUsername: jasmine.createSpy('getUsername').and.returnValue('testuser'),
      isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(true),
    };

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes([]), HeaderComponent],
      providers: [
        { provide: AuthService, useValue: mockAuthService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call logout and navigate to /home', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.logout();
    expect(mockAuthService.logout).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/home']);
  });

  it('should return correct username from AuthService', () => {
    expect(component.username).toBe('testuser');
  });

  it('should return correct isLoggedIn from AuthService', () => {
    expect(component.isLoggedIn).toBeTrue();
  });

  it('should navigate to /add-product', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.navigateTo('/anything');
    expect(navigateSpy).toHaveBeenCalledWith(['/add-product']);
  });

  it('should navigate to /delete-product', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.navigateToDelete('/anything');
    expect(navigateSpy).toHaveBeenCalledWith(['/delete-product']);
  });

  it('should navigate to /update-product', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.navigateToUpdate('/anything');
    expect(navigateSpy).toHaveBeenCalledWith(['/update-product']);
  });

  it('should navigate to /manage-users', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.navigateToManageUsers('/anything');
    expect(navigateSpy).toHaveBeenCalledWith(['/manage-users']);
  });

  it('should navigate to /my-cart', () => {
    const navigateSpy = spyOn(router, 'navigate');
    component.navigateToMyCart('/anything');
    expect(navigateSpy).toHaveBeenCalledWith(['/my-cart']);
  });
});
