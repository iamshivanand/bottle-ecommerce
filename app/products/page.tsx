export default function ProductsPage() {
  const products = [
    { id: '1', name: 'Tritan™ Classic 500ml', price: 19.99, material: 'BPA-Free Plastic', capacity: 500 },
    { id: '2', name: 'Sport Grip 750ml', price: 24.99, material: 'Impact Resistant Plastic', capacity: 750 },
    { id: '3', name: 'Kids Mini 350ml', price: 14.99, material: 'Lightweight Plastic', capacity: 350 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Our Products</h1>
        <p className="text-gray-400">Choose your bottle, then customize it</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 backdrop-blur hover:border-cyan-500 transition">
            <div className="aspect-square bg-gray-800 rounded-lg mb-4 flex items-center justify-center text-6xl">
              🍶
            </div>
            <h3 className="text-xl font-bold mb-2">{product.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{product.material} • {product.capacity}ml</p>
            <p className="text-2xl font-bold text-cyan-400 mb-4">${product.price}</p>
            <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform">
              Customize This Bottle
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
