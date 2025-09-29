export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-red-600 mb-4">Welcome to Foodies Restaurant</h2>
      <p className="text-lg mb-6">
        Taste the best food in town made with love and fresh ingredients.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-6 border rounded-xl shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">🍕 Pizza</h3>
          <p>Delicious cheesy pizzas with fresh toppings.</p>
        </div>
        <div className="p-6 border rounded-xl shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">🍔 Burgers</h3>
          <p>Juicy and flavorful burgers for every taste.</p>
        </div>
        <div className="p-6 border rounded-xl shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">🥗 Salads</h3>
          <p>Healthy and fresh salads with organic veggies.</p>
        </div>
      </div>
    </div>
  );
}
