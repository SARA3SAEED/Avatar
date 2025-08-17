import React from 'react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex">
      {/* Product Image */}
      <div className="w-32 h-32 flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
          <div className="text-right">
            <div className="font-bold text-red-600">${product.price}</div>
            {product.originalPrice && (
              <div className="text-xs text-gray-500 line-through">
                ${product.originalPrice}
              </div>
            )}
          </div>
        </div>
        
        <p className="text-gray-600 text-xs mb-2 line-clamp-2">
          {product.description}
        </p>

        {product.features && product.features.length > 0 && (
          <div className="text-xs text-gray-500">
            <strong>Features:</strong> {product.features[0]}
            {product.features.length > 1 && `, +${product.features.length - 1} more`}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;