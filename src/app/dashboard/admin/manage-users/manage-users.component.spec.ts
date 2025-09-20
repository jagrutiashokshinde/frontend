import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageUsersComponent } from './manage-users.component';
import { of, throwError } from 'rxjs';
import { UserService } from '../../../services/user.service';

fdescribe('ManageUsersComponent', () => {
  let component: ManageUsersComponent;
  let fixture: ComponentFixture<ManageUsersComponent>;
  let userServiceMock: any;

  beforeEach(async () => {
    userServiceMock = {
      getAllUsers: jasmine.createSpy('getAllUsers'),
      getUserById: jasmine.createSpy('getUserById'),
      deleteUser: jasmine.createSpy('deleteUser')
    };

    await TestBed.configureTestingModule({
      imports: [ManageUsersComponent],
      providers: [{ provide: UserService, useValue: userServiceMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(ManageUsersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch all users successfully', () => {
    const mockUsers = [{ id: 1, name: 'Alice' }];
    userServiceMock.getAllUsers.and.returnValue(of(mockUsers));

    component.fetchAllUsers();

    expect(component.users).toEqual(mockUsers);
    expect(component.message).toBe('All users fetched successfully');
    expect(component.userDetails).toBeNull();
  });

  it('should handle error when fetching all users', () => {
    userServiceMock.getAllUsers.and.returnValue(throwError(() => new Error('Error')));

    component.fetchAllUsers();

    expect(component.message).toBe('Error fetching users');
  });

  it('should fetch user by ID successfully', () => {
    const mockUser = { data: { id: 1, name: 'Alice' } };
    component.selectedUserId = 1;
    userServiceMock.getUserById.and.returnValue(of(mockUser));

    component.getUserById();

    expect(component.userDetails).toEqual(mockUser.data);
    expect(component.message).toBe('User fetched successfully');
    expect(component.users).toEqual([]);
  });

  it('should handle error when user not found', () => {
    component.selectedUserId = 1;
    userServiceMock.getUserById.and.returnValue(throwError(() => new Error('Not found')));

    component.getUserById();

    expect(component.message).toBe('User not found');
    expect(component.userDetails).toBeNull();
  });

  it('should delete user successfully and refetch users', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    userServiceMock.deleteUser.and.returnValue(of({}));
    userServiceMock.getAllUsers.and.returnValue(of([{ id: 2, name: 'Bob' }]));

    component.deleteUser(1);

    expect(userServiceMock.deleteUser).toHaveBeenCalledWith(1);
    expect(userServiceMock.getAllUsers).toHaveBeenCalled();
    expect(component.message).toBe('All users fetched successfully');
  });

  it('should not delete user if confirm is cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);

    component.deleteUser(1);

    expect(userServiceMock.deleteUser).not.toHaveBeenCalled();
  });

  it('should handle error when delete fails', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    userServiceMock.deleteUser.and.returnValue(throwError(() => new Error('Delete failed')));

    component.deleteUser(1);

    expect(component.message).toBe('Delete failed');
  });
});
