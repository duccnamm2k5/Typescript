import React, { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
};

function List() {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/products")
      .then((res) => setProducts(res.data))
      .catch(() => toast.error("Lỗi tải dữ liệu"));
  }, []);

  const handleDelete = async (id: number) => {
    try {
      if (window.confirm("Bạn có chắc muốn xoá sản phẩm này không?")) {
        await axios.delete(`http://localhost:3000/products/${id}`);
        setProducts((prev) => prev.filter((item) => item.id !== id));
        toast.success("Xoá thành công");
      }
    } catch (error) {
      toast.error(`Lỗi: ${(error as AxiosError)?.message}`);
    }
  };

  const handleEdit = (id: number) => {
    navigate(`/admin/edit/${id}`); // Điều hướng đến trang sửa theo đúng đường dẫn
  };

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <table className="table table-hover table-bordered table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Tên</th>
            <th>Ảnh</th>
            <th>Giá ($)</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product, index) => (
              <tr key={product.id}>
                <th>{index + 1}</th>
                <td>{product.name}</td>
                <td>
                  <img
                    src={product.image}
                    alt={product.name}
                    width={80}
                    height={80}
                    style={{ objectFit: "cover" }}
                  />
                </td>
                <td>{product.price}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => handleEdit(product.id)}
                  >
                    Sửa
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(product.id)}
                  >
                    Xoá
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center">
                Không có sản phẩm nào.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default List;
