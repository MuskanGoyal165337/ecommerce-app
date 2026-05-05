'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, Button, Form, Alert, Spinner, Badge, Pagination } from 'react-bootstrap';
import { Star, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface Review {
  _id: string;
  user: { _id: string; name: string };
  rating: number;
  title: string;
  comment: string;
  isVerifiedPurchase: boolean;
  createdAt: string;
}

interface ProductReviewsProps {
  productId: string;
  averageRating: number;
  totalReviews: number;
}

export default function ProductReviews({ productId, averageRating, totalReviews }: ProductReviewsProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form state
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/reviews/${productId}?page=${page}&limit=5`);
      const data = await res.json();
      if (data.success) {
        setReviews(data.data);
        setTotalPages(data.pagination.totalPages);
      }
    } catch {
      console.error('Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  }, [productId, page]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const res = await fetch(`/api/reviews/${productId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, title, comment }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit review');
      }

      setSuccess('Review submitted successfully!');
      setShowForm(false);
      setRating(5);
      setTitle('');
      setComment('');
      fetchReviews();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (value: number, interactive = false) => {
    return (
      <div className="d-flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={interactive ? 24 : 16}
            fill={(interactive ? hoverRating || rating : value) >= star ? '#ffc107' : 'none'}
            className={`${(interactive ? hoverRating || rating : value) >= star ? 'text-warning' : 'text-muted'} ${interactive ? 'cursor-pointer' : ''}`}
            onMouseEnter={() => interactive && setHoverRating(star)}
            onMouseLeave={() => interactive && setHoverRating(0)}
            onClick={() => interactive && setRating(star)}
            style={interactive ? { cursor: 'pointer' } : undefined}
          />
        ))}
      </div>
    );
  };

  return (
    <div>
      {/* Summary */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="text-center">
                <h2 className="mb-0 fw-bold">{averageRating.toFixed(1)}</h2>
                {renderStars(averageRating)}
                <small className="text-muted">{totalReviews} reviews</small>
              </div>
            </div>
            
            {user && (
              <Button
                variant={showForm ? 'outline-dark' : 'dark'}
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? 'Cancel' : 'Write a Review'}
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>

      {/* Review Form */}
      {showForm && user && (
        <Card className="border-0 shadow-sm mb-4">
          <Card.Body>
            <h5 className="mb-3">Write Your Review</h5>
            
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Rating</Form.Label>
                <div>{renderStars(rating, true)}</div>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Review Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Sum up your experience"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  maxLength={100}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your Review</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Share your experience with this product"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  maxLength={1000}
                />
              </Form.Group>

              <Button type="submit" variant="dark" disabled={submitting}>
                {submitting ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Submitting...
                  </>
                ) : (
                  'Submit Review'
                )}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      )}

      {/* Reviews List */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : reviews.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <Card.Body className="text-center py-5">
            <p className="text-muted mb-0">No reviews yet. Be the first to review!</p>
          </Card.Body>
        </Card>
      ) : (
        <>
          {reviews.map((review) => (
            <Card key={review._id} className="border-0 shadow-sm mb-3">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      {renderStars(review.rating)}
                      <strong>{review.title}</strong>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <small className="text-muted">
                        by {review.user.name} on {new Date(review.createdAt).toLocaleDateString()}
                      </small>
                      {review.isVerifiedPurchase && (
                        <Badge bg="success" className="d-flex align-items-center gap-1">
                          <CheckCircle size={12} />
                          Verified Purchase
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <p className="mb-0 mt-3">{review.comment}</p>
              </Card.Body>
            </Card>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-4">
              <Pagination>
                <Pagination.Prev
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                />
                {Array.from({ length: totalPages }).map((_, i) => (
                  <Pagination.Item
                    key={i + 1}
                    active={page === i + 1}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </Pagination.Item>
                ))}
                <Pagination.Next
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                />
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  );
}
