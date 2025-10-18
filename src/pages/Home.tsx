import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
}

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  useEffect(() => {
    axios.get('http://localhost:3000/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Lỗi khi tải dữ liệu');
        setLoading(false);
        console.error(error);
      });
  }, []);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
    alert(`✅ Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  const buyNow = (product: Product) => {
    alert(`🛒 Bạn đã mua "${product.name}" với giá ${product.price.toLocaleString()}đ!`);
  };

  // Tính toán phân trang
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(products.length / productsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container mt-4">
      <h2>Danh sách sản phẩm</h2>
      <div className="row">
        {currentProducts.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card h-100">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ objectFit: 'cover', height: '200px' }}
                />
              ) : (
                <div
                  className="bg-secondary text-white d-flex align-items-center justify-content-center"
                  style={{ height: '200px' }}
                >
                  Không có ảnh
                </div>
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">Giá: {product.price}đ</p>
                <div className="mt-auto d-flex justify-content-between">
                  <button className="btn btn-primary me-2" onClick={() => buyNow(product)}>
                    Mua ngay
                  </button>
                  <button className="btn btn-success" onClick={() => addToCart(product)}>
                    Thêm vào giỏ
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Phân trang */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <button
          className="btn btn-outline-secondary"
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          ← Trang trước
        </button>

        <span>Trang {currentPage} / {totalPages}</span>

        <button
          className="btn btn-outline-secondary"
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          Trang sau →
        </button>
      </div>

      {/* Giỏ hàng */}
      <div className="mt-4">
        <h4>🛒 Giỏ hàng: {cart.length} sản phẩm</h4>
      </div>
    </div>
  );
};

export default Home;
