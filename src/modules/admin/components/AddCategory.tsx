import axios from "axios";
import { X } from "lucide-react";
import { useState } from "react";
import { Api_key } from "../constants/ApiKey";

export default function AddCategory({
  setIsAddCategoryOpen,
  productData,
  setProductData,
}) {
  const [parentCategory, setParentCategory] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [error, setError] = useState({ nameError: "" });

  function handleCloseCategory() {
    setIsAddCategoryOpen(false);
  }

  function handleAddCategory() {
    if (!categoryName.trim()) {
      setError({ nameError: "Category name is required" });
      return;
    }

    setError({ nameError: "" });

    axios
      .post(
        "https://ohwdqklamwslzrhgkvup.supabase.co/rest/v1/categories",
        { name: categoryName, parent_id: parentCategory || null },
        {
          headers: {
            apikey: Api_key,
            Authorization: `bearer ${Api_key}`,
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
        },
      )
      .then((res) => {
        setProductData((prev) => [...prev, res.data[0]]);
        setIsAddCategoryOpen(false);
      });
  }

  return (
    <>
      {/* 🔹 Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={handleCloseCategory}
      />

      {/* 🔹 Drawer */}
      <div className="fixed top-0 right-0 h-full w-[400px] bg-white z-50 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-xl font-semibold">Add Category</h2>
          <X
            className="cursor-pointer hover:text-red-500"
            onClick={handleCloseCategory}
          />
        </div>

        {/* Body */}
        <div className="flex flex-col gap-6 p-6 flex-1">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Category Name</label>
            <input
              type="text"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {error.nameError && (
              <p className="text-red-500 text-sm">{error.nameError}</p>
            )}
          </div>

          {/* Parent Category */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Parent Category</label>
            <select
              value={parentCategory}
              onChange={(e) => setParentCategory(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select parent category</option>
              {productData.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t">
          <button
            onClick={handleCloseCategory}
            className="w-full py-2 rounded-md border hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleAddCategory}
            className="w-full py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition"
          >
            Add
          </button>
        </div>
      </div>
    </>
  );
}
