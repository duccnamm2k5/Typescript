import axios from "axios";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface FormData {
  name: string;
  image: string;
  price: number;
}

function Add() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = async (values) => {
    console.log("submit", values);
    await axios.post("http://localhost:3000/products", values);
    toast.success("Thêm thành công");
  };

  return (
    <div>
      <h1>Thêm mới</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            {...register("name", { required: "Tên là bắt buộc" })}
            type="text"
            className="form-control"
            id="name"
          />
          {errors.name && <div className="text-danger">{errors.name.message}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="image" className="form-label">
            Image
          </label>
          <input
            {...register("image", { required: "Link ảnh là bắt buộc" })}
            type="text"
            className="form-control"
            id="image"
          />
          {errors.image && <div className="text-danger">{errors.image.message}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            {...register("price", {
              required: "Giá là bắt buộc",
              valueAsNumber: true,
              min: { value: 1, message: "Giá phải lớn hơn 0" },
            })}
            type="number"
            className="form-control"
            id="price"
          />
          {errors.price && <div className="text-danger">{errors.price.message}</div>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Add;
