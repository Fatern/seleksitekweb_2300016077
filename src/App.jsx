import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section id="home" className="flex flex-col md:flex-row items-center justify-between p-8 bg-gray-100">
        <div>
          <h2 className="text-3xl font-bold mb-4">Selamat Datang di Website</h2>
          <p className="text-gray-700">
            Ini adalah informasi singkat di bagian hero untuk memperkenalkan isi website.
          </p>
        </div>
        <img
          src="https://via.placeholder.com/300x200"
          alt="Hero"
          className="rounded-lg shadow-lg mt-6 md:mt-0"
        />
      </section>
      <main id="data" className="flex-1 p-8">
        <h2 className="text-2xl font-semibold mb-4">Tampilkan Data</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
              <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-cover rounded" />
              <h3 className="text-lg font-bold mt-2">{product.title}</h3>
              <p className="text-gray-600">${product.price}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
