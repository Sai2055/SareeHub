import { Plus, Search, Trash } from "lucide-react";

import { useEffect, useState } from "react";
import axios from "axios";
import getCategories from "../services/Categories.services";
import { Api_key } from "../constants/ApiKey";
import AddCategory from "../components/AddCategory";

export default function Categories() {
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [productData, setProductData] = useState([]);
  const [selectedId, setSelectedId] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [FilteredSearch, setFilteredSearch] = useState(productData);
  const [selectAll, setSelectAll] = useState(false);
  const [isShimmer, setIsShimmer] = useState(false);

  useEffect(() => {
    async function fetchCategories() {
      setIsShimmer(true);
      const data = await getCategories();
      setIsShimmer(false);
      console.log(data);
      setProductData(data);
      setFilteredSearch(data);
    }
    fetchCategories();
  }, []);
  // console.log("Productdata1", productData);
  function handleAddCategoryModal() {
    setIsAddCategoryOpen(true);
  }
  function handleCheckBoxChange(id, checked) {
    if (checked) {
      const updated = [...selectedId, id];
      setSelectedId(updated);
      if (updated.length === selectedId.length) {
        setSelectAll(true);
      }
    } else {
      const updated = selectedId.filter((itemId) => itemId !== id);
      setSelectedId(updated);
      setSelectAll(false);
    }
  }

  async function handleDeleteCategory() {
    for (const id of selectedId) {
      try {
        // Step 1: delete products under category
        await axios.delete(
          `https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/products?category_id=eq.${id}`,
          {
            headers: {
              apikey: Api_key,
              Authorization: `Bearer ${Api_key}`,
            },
          },
        );

        // Step 2: delete category
        await axios.delete(
          `https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/categories?id=eq.${id}`,
          {
            headers: {
              apikey: Api_key,
              Authorization: `Bearer ${Api_key}`,
            },
          },
        );

        // Step 3: update UI
        setProductData((prev) => {
          const updated = prev.filter((item) => item.id !== id);
          setFilteredSearch(updated);
          return updated;
        });
      } catch (err) {
        console.log("Delete error:", err.response?.data);
      }
    }
  }

  function handleSearch(e) {
    const value = e.target.value;
    setSearchInput(value);
    const filteredData = productData.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase()),
    );
    setFilteredSearch(filteredData);
  }

  function handleReset() {
    setFilteredSearch(productData);
    setSearchInput("");
  }

  function handleSelectAll(e) {
    const checked = e.target.checked;
    setSelectAll(checked);
    console.log(checked);
    if (checked) {
      const allIds = FilteredSearch.map((item) => item.id);
      setSelectedId(allIds);
    } else {
      setSelectedId([]);
    }
  }
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* 🔹 Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Categories</h1>

        <div className="flex gap-3">
          <button
            onClick={handleDeleteCategory}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            <Trash size={18} /> Delete
          </button>

          <button
            onClick={handleAddCategoryModal}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            <Plus size={18} /> Add Category
          </button>
        </div>
      </div>

      {/* 🔹 Card */}
      <div className="bg-white shadow-sm p-5">
        {/* 🔍 Search + Actions */}
        <div className="flex justify-between items-center mb-5">
          <div className="relative w-[400px]">
            <input
              type="text"
              value={searchInput}
              placeholder="Search category..."
              onChange={handleSearch}
              className="w-full border px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <Search
              className="absolute right-3 top-2.5 text-gray-400"
              size={18}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
            >
              Reset
            </button>
          </div>
        </div>

        {/* 🔹 Table */}
        <div className="overflow-auto max-h-[400px] border    ">
          <table className="w-full text-sm">
            {/* Header */}
            <thead className="bg-gray-50 sticky top-0">
              <tr className="text-left text-gray-600">
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Parent</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {isShimmer ? (
                [...Array(6)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan="4" className="p-3">
                      <div className="animate-pulse h-8 bg-gray-200 rounded"></div>
                    </td>
                  </tr>
                ))
              ) : FilteredSearch.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    No categories found
                  </td>
                </tr>
              ) : (
                FilteredSearch.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedId.includes(item.id)}
                        onChange={(e) =>
                          handleCheckBoxChange(item.id, e.target.checked)
                        }
                      />
                    </td>
                    <td className="p-3">{item.id}</td>
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3 text-gray-500">
                      {item.parent_id || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔹 Modal */}
      {isAddCategoryOpen && (
        <AddCategory
          setIsAddCategoryOpen={setIsAddCategoryOpen}
          productData={productData}
          setProductData={setProductData}
        />
      )}
    </div>
  );
}
