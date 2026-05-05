'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, Form, Button, Accordion } from 'react-bootstrap';
import { Star } from 'lucide-react';

interface Category {
  name: string;
  count: number;
}

interface ProductFiltersProps {
  categories: Category[];
}

export default function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '');
  const [inStock, setInStock] = useState(searchParams.get('inStock') === 'true');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setMinRating(searchParams.get('minRating') || '');
    setInStock(searchParams.get('inStock') === 'true');
  }, [searchParams]);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (selectedCategory) {
      params.set('category', selectedCategory);
    } else {
      params.delete('category');
    }

    if (minPrice) {
      params.set('minPrice', minPrice);
    } else {
      params.delete('minPrice');
    }

    if (maxPrice) {
      params.set('maxPrice', maxPrice);
    } else {
      params.delete('maxPrice');
    }

    if (minRating) {
      params.set('minRating', minRating);
    } else {
      params.delete('minRating');
    }

    if (inStock) {
      params.set('inStock', 'true');
    } else {
      params.delete('inStock');
    }

    params.delete('page');
    router.push(`/products?${params.toString()}`);
  };

  const clearFilters = () => {
    const search = searchParams.get('search');
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    router.push(`/products?${params.toString()}`);
  };

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0 fw-semibold">Filters</h5>
          <Button variant="link" size="sm" onClick={clearFilters} className="text-muted p-0">
            Clear All
          </Button>
        </div>

        <Accordion defaultActiveKey={['0', '1', '2']} alwaysOpen flush>
          {/* Categories */}
          <Accordion.Item eventKey="0">
            <Accordion.Header>Categories</Accordion.Header>
            <Accordion.Body className="px-0">
              <Form.Check
                type="radio"
                id="category-all"
                label="All Categories"
                name="category"
                checked={selectedCategory === ''}
                onChange={() => setSelectedCategory('')}
                className="mb-2"
              />
              {categories.map((category) => (
                <Form.Check
                  key={category.name}
                  type="radio"
                  id={`category-${category.name}`}
                  label={`${category.name} (${category.count})`}
                  name="category"
                  checked={selectedCategory === category.name}
                  onChange={() => setSelectedCategory(category.name)}
                  className="mb-2"
                />
              ))}
            </Accordion.Body>
          </Accordion.Item>

          {/* Price Range */}
          <Accordion.Item eventKey="1">
            <Accordion.Header>Price Range</Accordion.Header>
            <Accordion.Body className="px-0">
              <div className="d-flex gap-2 align-items-center">
                <Form.Control
                  type="number"
                  placeholder="Min"
                  size="sm"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <span>-</span>
                <Form.Control
                  type="number"
                  placeholder="Max"
                  size="sm"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </Accordion.Body>
          </Accordion.Item>

          {/* Rating */}
          <Accordion.Item eventKey="2">
            <Accordion.Header>Customer Rating</Accordion.Header>
            <Accordion.Body className="px-0">
              {[4, 3, 2, 1].map((rating) => (
                <Form.Check
                  key={rating}
                  type="radio"
                  id={`rating-${rating}`}
                  name="rating"
                  checked={minRating === String(rating)}
                  onChange={() => setMinRating(String(rating))}
                  className="mb-2"
                  label={
                    <span className="d-flex align-items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < rating ? '#ffc107' : 'none'}
                          className={i < rating ? 'text-warning' : 'text-muted'}
                        />
                      ))}
                      <span className="ms-1">& Up</span>
                    </span>
                  }
                />
              ))}
              <Form.Check
                type="radio"
                id="rating-all"
                label="All Ratings"
                name="rating"
                checked={minRating === ''}
                onChange={() => setMinRating('')}
                className="mb-2"
              />
            </Accordion.Body>
          </Accordion.Item>

          {/* Availability */}
          <Accordion.Item eventKey="3">
            <Accordion.Header>Availability</Accordion.Header>
            <Accordion.Body className="px-0">
              <Form.Check
                type="checkbox"
                id="inStock"
                label="In Stock Only"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
              />
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        <Button variant="dark" className="w-100 mt-3" onClick={applyFilters}>
          Apply Filters
        </Button>
      </Card.Body>
    </Card>
  );
}
