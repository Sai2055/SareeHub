import axios, { Axios } from "axios";
import { Axis3D, Plus, Search, Table, Trash, X } from "lucide-react";
import { useEffect, useState } from "react";
import getCategories from "../services/Categories.services";
import { Api_key } from "../constants/ApiKey";
import AddProduct from "../components/AddProduct";

export default function Products() {
  const [searchInput, setSearchInput] = useState("");
  const [productData, setProductData] = useState([]);
  const [filterData, setFilterData] = useState(productData);
  const [isAddProduct, setIsAddProduct] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedId, setSelectedId] = useState([]);
  const [isShimmer, setIsShimmer] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Categories");

  function handleSearch(e) {
    const value = e.target.value;
    setSearchInput(value);
    const updatedSearch = productData.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase()),
    );
    setFilterData(updatedSearch);
  }

  useEffect(() => {
    async function categoryDataDropDown() {
      const categoriesData = await getCategories();
      setCategoryData(categoriesData);
    }
    categoryDataDropDown();

    setIsShimmer(true);
    axios
      .get("https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/products", {
        headers: {
          apikey: Api_key,
          Authorization: `Bearer ${Api_key}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setIsShimmer(false);
        console.log(res.data);
        setProductData(res.data);
        setFilterData(res.data);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
      });
  }, []);

  function handleAddProduct() {
    setIsAddProduct(true);
  }

  function handleCheckBox(id, checked) {
    if (checked) {
      let updated = [...selectedId, id];
      setSelectedId(updated);
      if (updated.length === productData.length) {
        setSelectAll(true);
      }
    } else {
      const updated = selectedId.filter((itemId) => itemId !== id);
      setSelectedId(updated);
      setSelectAll(false);
    }
  }

  function handleSelectAll(checked) {
    setSelectAll(checked);
    if (checked) {
      setSelectedId(productData.map((item) => item.id));
    } else {
      setSelectedId([]);
    }
  }
  function handleDeleteProducts() {
    selectedId.forEach((id) => {
      axios
        .delete(
          `https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/products?id=eq.${id}`,
          {
            headers: {
              apikey: Api_key,
              Authorization: `Bearer ${Api_key}`,
              Prefer: "return=minimal",
              "Content-Type": "application/json",
            },
          },
        )
        .then(() => {
          setProductData((prev) => {
            const updated = prev.filter((item) => item.id !== id);
            setFilterData(updated);
            return updated;
          });
        });
    });
  }

  function handleReset() {
    setFilterData(productData);
    setSelectedCategory("Categories");
    setSelectAll(false);
    setSelectedId([]);
    setFilterData(productData);
  }

  function handleCategoryDataFilter(e) {
    let value = e.target.value;
    setSelectedCategory(value);
    if (value === "Categories") {
      setFilterData(productData);
      return;
    }
    const categoryFilter = productData.filter(
      (item) => item.category_id == value,
    );
    setFilterData(categoryFilter);
  }
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* 🔹 Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Products</h1>

        <div className="flex gap-3">
          <button
            onClick={handleDeleteProducts}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            <Trash size={18} /> Delete
          </button>

          <button
            onClick={handleAddProduct}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      {/* 🔹 Card */}
      <div className="bg-white  shadow-sm  p-7">
        {/* 🔍 Search + Filters */}
        <div className="flex justify-between items-center mb-5">
          {/* Search */}
          <div className="relative w-[350px]">
            <input
              type="text"
              value={searchInput}
              placeholder="Search product..."
              onChange={handleSearch}
              className="w-full border px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <Search
              className="absolute right-3 top-2.5 text-gray-400"
              size={18}
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={handleCategoryDataFilter}
            className="border  px-6 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="Categories">All Categories</option>
            {categoryData.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          {/* Reset */}
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
          >
            Reset
          </button>
        </div>

        {/* 🔹 Table */}
        <div className="overflow-auto max-h-[420px] border ">
          <table className="w-full text-sm">
            {/* Header */}
            <thead className="bg-gray-50 sticky top-0">
              <tr className="text-left text-gray-600">
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </th>
                <th className="p-3">Name</th>
                <th className="p-3">Image</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Category</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {isShimmer ? (
                [...Array(6)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan="6" className="p-3">
                      <div className="animate-pulse h-8 bg-gray-200 rounded"></div>
                    </td>
                  </tr>
                ))
              ) : filterData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    No products found
                  </td>
                </tr>
              ) : (
                filterData.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedId.includes(item.id)}
                        onChange={(e) =>
                          handleCheckBox(item.id, e.target.checked)
                        }
                      />
                    </td>

                    <td className="p-3 ">{item.name}</td>

                    <td className="p-3">
                      <img
                        src={item.image}
                        alt=""
                        className="w-10 h-10 object-cover border rounded"
                      />
                    </td>

                    <td className="p-3">₹{item.price}</td>

                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          item.stock > 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {item.stock > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>

                    <td className="p-3 text-gray-500">{item.category_id}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔹 Modal */}
      {isAddProduct && (
        <AddProduct
          setIsAddProduct={setIsAddProduct}
          setProductData={setProductData}
          setFilterData={setFilterData}
        />
      )}
    </div>
  );
}
