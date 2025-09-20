export interface MenuItem {
  label: string;
  icon?: string;
  path: string;
}

export const MENU_CONFIG: { [key: string]: MenuItem[] } = {
  CUSTOMER: [
    { label: '🏠 Home',            path: '/customer' },
    { label: '🛒 My Cart',         path: '/my-cart' },
    { label: '📦 My Orders',       path: '/order-history' },
  ],
  
  MERCHANT: [
    { label: '🏠 Home',            path: '/merchant' },
    { label: '➕ Add Product',     path: '/add-product' },
    // { label: '✏️ Update Product',  path: '/update-product' },
    { label: '📋 My Products',     path: '/merchant-products' },
    { label: '🗃️ All Products',     path: 'view-product' },
  ],
  
  ADMIN: [
    { label: '🏠 Home',            path: '/admin' },
    { label: '👥 Manage Users',    path: '/manage-users' },
    { label: '➕ Add Product',     path: '/add-product' },
    { label: '🧾 All Orders',      path: '/all-orders' },
    { label: '📋 My Products',     path: '/merchant-products' },
    { label: '🗃️ All Products',     path: 'view-product' },
  ]
};
