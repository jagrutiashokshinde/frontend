import { Routes } from '@angular/router';

import { HomeComponent } from './auth/home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { AdminComponent } from './dashboard/admin/admin.component';
import { MerchantComponent } from './dashboard/merchant/merchant.component';
import { CustomerComponent } from './dashboard/customer/customer.component';

import { AuthGuard } from './guards/auth.guard';
import { AddProductComponent } from './dashboard/merchant/add-product/add-product.component';
import { HeaderComponent } from './header/header.component';
import { SeeProductsComponent } from './dashboard/customer/see-products/see-products.component';

import { ManageUsersComponent } from './dashboard/admin/manage-users/manage-users.component';
import { CartComponent } from './dashboard/customer/cart/cart.component';
import { UserProfileComponent } from './profile/profile.component';
import { OrderHistoryComponent } from './order-history/order-history.component';
import { MerchantProductsComponent } from './dashboard/merchant/merchant-products/merchant-products.component';
import { HomeProductsComponent } from './auth/home/home-products/home-products.component';
import { AllOrdersComponent } from './dashboard/admin/all-orders/all-orders.component';
import { ReceiptComponent } from './receipt/receipt.component';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'admin', component: AdminComponent, canActivate: [AuthGuard] },
  { path: 'merchant', component: MerchantComponent, canActivate: [AuthGuard] },
  { path: 'customer', component: CustomerComponent, canActivate: [AuthGuard] },

  { path: 'add-product', component: AddProductComponent },
  
  { path: 'manage-users', component: ManageUsersComponent },
  { path: 'view-products', component: SeeProductsComponent },

  { path: 'my-cart', component: CartComponent },
  {path: 'order-history', component: OrderHistoryComponent},
  {path: 'merchant-products', component:MerchantProductsComponent},
  {path:'home-products',component:HomeProductsComponent},
  {path:'all-orders',component:AllOrdersComponent},
  

  {
    path: 'customer/place-order',
    loadComponent: () =>
      import('./dashboard/customer/place-order/place-order.component').then(
        (m) => m.PlaceOrderComponent
      ),
    canActivate: [AuthGuard],
    data: { expectedRole: 'CUSTOMER' }
  },

  { path: 'profile', component: UserProfileComponent },
  { path: 'receipt', component: ReceiptComponent },
  { path: 'header', component: HeaderComponent, canActivate: [AuthGuard] },

  { path: '**', redirectTo: 'home' }

];
