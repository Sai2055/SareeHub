import axios from "axios";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import getCategories from "../services/Categories.services";
import { Api_key } from "../constants/ApiKey";
import { supabase } from "../../../services/supabaseClient";

export default function AddProduct({
  setIsAddProduct,
  setProductData,
  setFilterData,
}) {
  const [productDetails, setProductDetails] = useState({
    name: "",
    description: "",
    category_id: "",
    price: "",
    stock: "",
  });

  const [productImage, setProductImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [productImageUrl, setProductImageUrl] = useState("");

  function handleCloseProduct() {
    setIsAddProduct(false);
  }

  function handleProductDetails(e) {
    setProductDetails((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  useEffect(() => {
    async function fetchCategories() {
      const data = await getCategories();
      setCategories(data);
    }
    fetchCategories();
  }, []);

  async function handleAddProduct() {
    const imageUrl = await uploadImage(productImage);

    const payload = {
      ...productDetails,
      image: imageUrl,
    };

    axios
      .post(
        "https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/products",
        payload,
        {
          headers: {
            apikey: Api_key,
            Authorization: `Bearer ${Api_key}`,
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
        },
      )
      .then((res) => {
        setProductData((prev) => [...prev, res.data[0]]);
        setFilterData((prev) => [...prev, res.data[0]]);
        setIsAddProduct(false);
      });
  }

  async function uploadImage(file) {
    if (!file) return "";

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("product-images")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(fileName);

    return data.publicUrl;
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    setProductImage(file);

    if (file) {
      const preview = URL.createObjectURL(file);
      setProductImageUrl(preview);
    }
  }

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" onClick={handleCloseProduct} />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[450px] bg-white shadow-xl flex flex-col border">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <div>
            <p className="text-xl font-semibold">Add Product</p>
            <p className="text-gray-500 text-sm">Enter product details below</p>
          </div>

          <X
            className="cursor-pointer text-gray-600 hover:text-red-500"
            onClick={handleCloseProduct}
          />
        </div>

        {/* Body */}
        <div className="flex flex-col gap-5 p-5 flex-1 overflow-auto">
          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Product Name</label>
            <input
              type="text"
              name="name"
              value={productDetails.name}
              onChange={handleProductDetails}
              className="border border-gray-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Description</label>
            <input
              type="text"
              name="description"
              value={productDetails.description}
              onChange={handleProductDetails}
              className="border border-gray-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Image */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="border border-gray-500 px-3 py-2 bg-white"
            />

            {productImageUrl && (
              <img
                src={productImageUrl}
                alt=""
                className="w-16 h-16 object-cover border mt-2"
              />
            )}
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Category</label>
            <select
              name="category_id"
              value={productDetails.category_id}
              onChange={handleProductDetails}
              className="border border-gray-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select category</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Price</label>
            <input
              type="number"
              name="price"
              value={productDetails.price}
              onChange={handleProductDetails}
              className="border border-gray-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Stock */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Stock</label>
            <input
              type="number"
              name="stock"
              value={productDetails.stock}
              onChange={handleProductDetails}
              className="border border-gray-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t">
          <button
            onClick={handleCloseProduct}
            className="w-full py-2 border hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleAddProduct}
            className="w-full py-2 bg-green-600 text-white hover:bg-green-700"
          >
            Add Product
          </button>
        </div>
      </div>
    </>
  );
}
