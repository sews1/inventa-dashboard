import { useEffect, useState } from "react";

export default function EditProductModal({
  isOpen,
  onClose,
  product,
  onSubmit,
  loading,
}) {
  const [form, setForm] = useState({ name: "", price: "", stock: "" });

  useEffect(() => {
    if (product) {
      setForm({ name: product.name ?? "", price: product.price ?? "", stock: product.stock ?? "" });
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleChange = (field) => (e) => setForm((s) => ({ ...s, [field]: e.target.value }));

  const submitForm = (e) => {
    e.preventDefault();
    onSubmit({ ...form });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-lg animate-fadeIn">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Edit Product</h2>

        <form onSubmit={submitForm} className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Product Name</label>
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.name}
              onChange={handleChange("name")}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Price</label>
            <input
              type="number"
              className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.price}
              onChange={handleChange("price")}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Stock</label>
            <input
              type="number"
              className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.stock}
              onChange={handleChange("stock")}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
