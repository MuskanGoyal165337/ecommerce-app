'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Navbar as BSNavbar,
  Nav,
  Container,
  Form,
  FormControl,
  Button,
  Badge,
  Dropdown,
  Offcanvas,
} from 'react-bootstrap';
import { Search, ShoppingCart, Heart, User, Menu, LogOut, Package, Settings } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { getItemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
    router.refresh();
  };

  const cartCount = getItemCount();

  return (
    <>
      <BSNavbar bg="white" expand="lg" sticky="top" className="shadow-sm py-3">
        <Container>
          <Link href="/" className="navbar-brand fw-bold fs-4 text-dark text-decoration-none">
            ShopStore
          </Link>

          {/* Mobile menu button */}
          <Button
            variant="outline-secondary"
            className="d-lg-none border-0"
            onClick={() => setShowMobileMenu(true)}
          >
            <Menu size={24} />
          </Button>

          {/* Desktop Navigation */}
          <div className="d-none d-lg-flex flex-grow-1 align-items-center">
            <Nav className="ms-4">
              <Link href="/products" className="nav-link text-dark">
                All Products
              </Link>
              <Link href="/products?category=Electronics" className="nav-link text-dark">
                Electronics
              </Link>
              <Link href="/products?category=Clothing" className="nav-link text-dark">
                Clothing
              </Link>
              <Link href="/products?category=Home" className="nav-link text-dark">
                Home
              </Link>
            </Nav>

            {/* Search Bar */}
            <Form onSubmit={handleSearch} className="d-flex mx-auto" style={{ maxWidth: '400px', flex: 1 }}>
              <div className="position-relative w-100">
                <FormControl
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pe-5"
                />
                <Button
                  type="submit"
                  variant="link"
                  className="position-absolute top-50 end-0 translate-middle-y text-muted"
                >
                  <Search size={20} />
                </Button>
              </div>
            </Form>

            {/* Right side icons */}
            <Nav className="ms-auto align-items-center gap-2">
              {user && (
                <Link href="/wishlist" className="nav-link position-relative p-2">
                  <Heart size={22} className="text-dark" />
                </Link>
              )}

              <Link href="/cart" className="nav-link position-relative p-2">
                <ShoppingCart size={22} className="text-dark" />
                {cartCount > 0 && (
                  <Badge
                    bg="dark"
                    pill
                    className="position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: '0.65rem' }}
                  >
                    {cartCount}
                  </Badge>
                )}
              </Link>

              {user ? (
                <Dropdown align="end">
                  <Dropdown.Toggle
                    variant="link"
                    className="nav-link p-2 text-dark"
                    id="user-dropdown"
                  >
                    <User size={22} />
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Header>Hi, {user.name}</Dropdown.Header>
                    <Dropdown.Divider />
                    <Dropdown.Item as={Link} href="/account">
                      <User size={16} className="me-2" />
                      My Account
                    </Dropdown.Item>
                    <Dropdown.Item as={Link} href="/orders">
                      <Package size={16} className="me-2" />
                      My Orders
                    </Dropdown.Item>
                    {user.role === 'admin' && (
                      <>
                        <Dropdown.Divider />
                        <Dropdown.Item as={Link} href="/admin">
                          <Settings size={16} className="me-2" />
                          Admin Panel
                        </Dropdown.Item>
                      </>
                    )}
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogout}>
                      <LogOut size={16} className="me-2" />
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              ) : (
                <Link href="/login">
                  <Button variant="dark" size="sm">
                    Sign In
                  </Button>
                </Link>
              )}
            </Nav>
          </div>
        </Container>
      </BSNavbar>

      {/* Mobile Offcanvas Menu */}
      <Offcanvas show={showMobileMenu} onHide={() => setShowMobileMenu(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold">Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form onSubmit={handleSearch} className="mb-4">
            <div className="d-flex gap-2">
              <FormControl
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button type="submit" variant="dark">
                <Search size={18} />
              </Button>
            </div>
          </Form>

          <Nav className="flex-column gap-2">
            <Link href="/products" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
              All Products
            </Link>
            <Link href="/products?category=Electronics" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
              Electronics
            </Link>
            <Link href="/products?category=Clothing" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
              Clothing
            </Link>
            <Link href="/products?category=Home" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
              Home
            </Link>
            <hr />
            <Link href="/cart" className="nav-link text-dark d-flex align-items-center" onClick={() => setShowMobileMenu(false)}>
              <ShoppingCart size={18} className="me-2" />
              Cart {cartCount > 0 && <Badge bg="dark" className="ms-2">{cartCount}</Badge>}
            </Link>
            {user && (
              <Link href="/wishlist" className="nav-link text-dark d-flex align-items-center" onClick={() => setShowMobileMenu(false)}>
                <Heart size={18} className="me-2" />
                Wishlist
              </Link>
            )}
            <hr />
            {user ? (
              <>
                <Link href="/account" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
                  My Account
                </Link>
                <Link href="/orders" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
                  My Orders
                </Link>
                {user.role === 'admin' && (
                  <Link href="/admin" className="nav-link text-dark" onClick={() => setShowMobileMenu(false)}>
                    Admin Panel
                  </Link>
                )}
                <Button variant="outline-dark" className="mt-2" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <div className="d-flex flex-column gap-2">
                <Link href="/login" onClick={() => setShowMobileMenu(false)}>
                  <Button variant="dark" className="w-100">Sign In</Button>
                </Link>
                <Link href="/register" onClick={() => setShowMobileMenu(false)}>
                  <Button variant="outline-dark" className="w-100">Create Account</Button>
                </Link>
              </div>
            )}
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
