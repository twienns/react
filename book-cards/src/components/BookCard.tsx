import './BookCard.css';
import { useEffect, useState } from 'react';
import type { BookCardProps } from '../types';

export default function BookCard({ title, authors, coverImage }: BookCardProps) {
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    const url = URL.createObjectURL(coverImage);
    setImageUrl(url); 
    return () => URL.revokeObjectURL(url);
  }, [coverImage]);

  return (
    <div className="book-card">
      <div className="book-card__image">
        {imageUrl ? (
          <img src={imageUrl} alt={title} />
        ) : (
          <div className="book-card__image-placeholder">Загрузка...</div>
        )}
      </div>
      <h3 className="book-card__title">{title}</h3>
      <p className="book-card__authors">{authors.join(', ')}</p>
    </div>
  );
}