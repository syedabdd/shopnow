import React from 'react'
import ProductBox from '../ProductBox'

async function FeaturesProduct() {
  const response = await fetch(`https://fakestoreapi.com/products`);
  const data = await response.json();

  return (
    <div className="px-10">
      <h2 className="text-3xl mb-6 font-bold">Product Check</h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((prod) => (
          <ProductBox key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
}

export default FeaturesProduct;
