import { useState } from 'react'
import '../styles/productCard.css'

export default function ProductCard({ product }) {
  const [activeColor, setActiveColor] = useState(0)

  return (
    <div className="product-card">
      <div
        className="product-card__image"
        style={{ backgroundColor: product.colors[activeColor] + '18' }}
      >
        <span className="product-card__shoe-icon">👟</span>
      </div>
      <div className="product-card__info">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price}</p>
        <div className="product-card__colors">
          {product.colors.map((color, i) => (
            <button
              key={i}
              className={`product-card__color-dot ${i === activeColor ? 'product-card__color-dot--active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setActiveColor(i)}
              aria-label={`Select color ${i + 1}`}
            />
          ))}
        </div>
        <div className="product-card__cart-btn">Add to Cart</div>
      </div>
    </div>
  )
}
