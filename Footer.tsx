'use client';

import { Container, Row, Col } from 'react-bootstrap';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto">
      <Container className="py-5">
        <Row className="g-4">
          <Col lg={4} md={6}>
            <h5 className="fw-bold mb-3">ShopStore</h5>
            <p className="text-white-50 mb-3">
              Your one-stop destination for quality products at great prices.
              Shop with confidence and enjoy fast delivery.
            </p>
            <div className="d-flex flex-column gap-2 text-white-50">
              <div className="d-flex align-items-center gap-2">
                <MapPin size={16} />
                <span>123 Commerce Street, City, Country</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Phone size={16} />
                <span>+1 234 567 890</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Mail size={16} />
                <span>support@shopstore.com</span>
              </div>
            </div>
          </Col>

          <Col lg={2} md={6}>
            <h6 className="fw-semibold mb-3">Shop</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/products" className="text-white-50 text-decoration-none hover-light">
                  All Products
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/products?category=Electronics" className="text-white-50 text-decoration-none">
                  Electronics
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/products?category=Clothing" className="text-white-50 text-decoration-none">
                  Clothing
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/products?category=Home" className="text-white-50 text-decoration-none">
                  Home &amp; Garden
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6}>
            <h6 className="fw-semibold mb-3">Account</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/login" className="text-white-50 text-decoration-none">
                  Sign In
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/register" className="text-white-50 text-decoration-none">
                  Create Account
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/orders" className="text-white-50 text-decoration-none">
                  Order History
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/wishlist" className="text-white-50 text-decoration-none">
                  Wishlist
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6}>
            <h6 className="fw-semibold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Help Center
                </Link>
              </li>
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Shipping Info
                </Link>
              </li>
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Returns
                </Link>
              </li>
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Contact Us
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6}>
            <h6 className="fw-semibold mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Privacy Policy
                </Link>
              </li>
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Terms of Service
                </Link>
              </li>
              <li className="mb-2">
                <Link href="#" className="text-white-50 text-decoration-none">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>

      <div className="border-top border-secondary">
        <Container className="py-3">
          <Row className="align-items-center">
            <Col md={6} className="text-center text-md-start text-white-50 small">
              &copy; {new Date().getFullYear()} ShopStore. All rights reserved.
            </Col>
            <Col md={6} className="text-center text-md-end text-white-50 small mt-2 mt-md-0">
              Secure payments powered by Razorpay
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
}
