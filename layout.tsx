'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Spinner, Alert, Offcanvas, Button } from 'react-bootstrap';
import { Menu } from 'lucide-react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import AdminSidebar from '@/components/admin/AdminSidebar';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/login?redirect=/admin');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
        <p className="mt-3">Loading admin panel...</p>
      </Container>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          Access denied. Admin privileges required.
        </Alert>
      </Container>
    );
  }

  return (
    <div className="d-flex">
      {/* Desktop Sidebar */}
      <div className="d-none d-lg-block">
        <AdminSidebar />
      </div>

      {/* Mobile Sidebar */}
      <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} className="bg-dark">
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title className="text-white">Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <AdminSidebar />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Content */}
      <div className="flex-grow-1" style={{ marginLeft: '250px' }}>
        {/* Mobile Header */}
        <div className="d-lg-none bg-dark text-white p-3 d-flex align-items-center gap-3">
          <Button variant="outline-light" size="sm" onClick={() => setShowSidebar(true)}>
            <Menu size={20} />
          </Button>
          <span className="fw-bold">Admin Panel</span>
        </div>

        <div className="p-4" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
          {children}
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 991.98px) {
          .flex-grow-1 {
            margin-left: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <AdminLayoutContent>{children}</AdminLayoutContent>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
