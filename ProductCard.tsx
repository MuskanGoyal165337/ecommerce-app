'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, Button, Badge } from 'react-bootstrap';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import type { IProduct } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '/placeholder.jpg',
      stock: product.stock,
    });
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (user) {
      await toggleWishlist(product._id);
    }
  };

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <Card className="h-100 border-0 shadow-sm product-card">
      <Link href={`/products/${product.slug}`} className="text-decoration-none">
        <div className="position-relative">
          <div className="ratio ratio-1x1">
            <Image
              src={product.images[0] || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="card-img-top object-fit-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          </div>
          
          {/* Badges */}
          <div className="position-absolute top-0 start-0 p-2 d-flex flex-column gap-1">
            {discount > 0 && (
              <Badge bg="danger">{discount}% OFF</Badge>
            )}
            {product.featured && (
              <Badge bg="warning" text="dark">Featured</Badge>
            )}
            {product.stock === 0 && (
              <Badge bg="secondary">Out of Stock</Badge>
            )}
          </div>

          {/* Wishlist Button */}
          {user && (
            <Button
              variant="light"
              size="sm"
              className="position-absolute top-0 end-0 m-2 rounded-circle p-2"
              onClick={handleToggleWishlist}
              aria-label="Add to wishlist"
            >
              <Heart
                size={18}
                fill={isInWishlist(product._id) ? 'currentColor' : 'none'}
                className={isInWishlist(product._id) ? 'text-danger' : ''}
              />
            </Button>
          )}
        </div>
      </Link>

      <Card.Body className="d-flex flex-column">
        <div className="mb-1">
          <small className="text-muted">{product.category}</small>
        </div>
        
        <Link href={`/products/${product.slug}`} className="text-decoration-none text-dark">
          <Card.Title className="h6 mb-2 text-truncate" title={product.name}>
            {product.name}
          </Card.Title>
        </Link>

        {/* Rating */}
        <div className="d-flex align-items-center gap-1 mb-2">
          <Star size={14} fill="#ffc107" className="text-warning" />
          <small className="fw-medium">{product.ratings.average.toFixed(1)}</small>
          <small className="text-muted">({product.ratings.count})</small>
        </div>

        {/* Price */}
        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="h5 mb-0 fw-bold">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.comparePrice && (
            <span className="text-muted text-decoration-line-through small">
              ₹{product.comparePrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <Button
          variant={product.stock > 0 ? 'dark' : 'secondary'}
          className="w-100 mt-auto d-flex align-items-center justify-content-center gap-2"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <ShoppingCart size={16} />
          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </Card.Body>

      <style jsx global>{`
        .product-card {
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
    </Card>
  );
}
