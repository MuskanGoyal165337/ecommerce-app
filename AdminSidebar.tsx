'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav } from 'react-bootstrap';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Store,
} from 'lucide-react';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/customers', label: 'Customers', icon: Users },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-dark text-white vh-100 p-3 position-fixed" style={{ width: '250px' }}>
      <Link href="/admin" className="d-flex align-items-center gap-2 text-white text-decoration-none mb-4">
        <Store size={24} />
        <span className="h5 mb-0 fw-bold">ShopStore Admin</span>
      </Link>

      <Nav className="flex-column gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/admin' && pathname.startsWith(item.href));
          
          return (
            <Nav.Item key={item.href}>
              <Link
                href={item.href}
                className={`nav-link d-flex align-items-center gap-2 rounded ${
                  isActive ? 'bg-white text-dark' : 'text-white-50 hover-bg-dark'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            </Nav.Item>
          );
        })}
      </Nav>

      <div className="position-absolute bottom-0 start-0 end-0 p-3 border-top border-secondary">
        <Link href="/" className="btn btn-outline-light btn-sm w-100">
          Back to Store
        </Link>
      </div>

      <style jsx global>{`
        .hover-bg-dark:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}
