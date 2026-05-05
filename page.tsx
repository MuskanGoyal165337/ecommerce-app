'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, Form, Button, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { ArrowLeft } from 'lucide-react';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    comparePrice: '',
    category: '',
    subcategory: '',
    stock: '',
    images: '',
    tags: '',
    featured: false,
    isActive: true,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${resolvedParams.id}`);
        const data = await res.json();

        if (data.success) {
          const product = data.data;
          setFormData({
            name: product.name,
            description: product.description,
            price: String(product.price),
            comparePrice: product.comparePrice ? String(product.comparePrice) : '',
            category: product.category,
            subcategory: product.subcategory || '',
            stock: String(product.stock),
            images: product.images.join('\n'),
            tags: product.tags.join(', '),
            featured: product.featured,
            isActive: product.isActive,
          });
        } else {
          setError('Product not found');
        }
      } catch {
        setError('Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [resolvedParams.id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : undefined,
        category: formData.category,
        subcategory: formData.subcategory || undefined,
        stock: parseInt(formData.stock),
        images: formData.images.split('\n').filter((url) => url.trim()),
        tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        featured: formData.featured,
        isActive: formData.isActive,
      };

      const res = await fetch(`/api/products/${resolvedParams.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to update product');
      }

      router.push('/admin/products');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div>
      <Link href="/admin/products" className="text-decoration-none text-dark d-inline-flex align-items-center gap-2 mb-4">
        <ArrowLeft size={20} />
        Back to Products
      </Link>

      <h1 className="h3 fw-bold mb-4">Edit Product</h1>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      <Card className="border-0 shadow-sm">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="g-4">
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Product Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Description *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Price (₹) *</Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                        step="0.01"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Compare Price (₹)</Form.Label>
                      <Form.Control
                        type="number"
                        name="comparePrice"
                        value={formData.comparePrice}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Image URLs (one per line)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="images"
                    value={formData.images}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Tags (comma separated)</Form.Label>
                  <Form.Control
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Card className="bg-light border-0">
                  <Card.Body>
                    <Form.Group className="mb-3">
                      <Form.Label>Category *</Form.Label>
                      <Form.Control
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Subcategory</Form.Label>
                      <Form.Control
                        type="text"
                        name="subcategory"
                        value={formData.subcategory}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Stock *</Form.Label>
                      <Form.Control
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                        min="0"
                      />
                    </Form.Group>

                    <hr />

                    <Form.Check
                      type="checkbox"
                      id="featured"
                      name="featured"
                      label="Featured Product"
                      checked={formData.featured}
                      onChange={handleChange}
                      className="mb-2"
                    />

                    <Form.Check
                      type="checkbox"
                      id="isActive"
                      name="isActive"
                      label="Active (visible to customers)"
                      checked={formData.isActive}
                      onChange={handleChange}
                    />
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <hr />

            <div className="d-flex gap-2">
              <Button type="submit" variant="dark" disabled={saving}>
                {saving ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </Button>
              <Link href="/admin/products">
                <Button variant="outline-secondary">Cancel</Button>
              </Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
