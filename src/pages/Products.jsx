import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../services/api";
import EditProductModal from "../components/EditProductModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import toast, { Toaster } from "react-hot-toast";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" });

  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const ITEMS_PER_PAGE = 5;
  const LOW_STOCK_THRESHOLD = 5; // highlight if stock <= 5

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* ================= ADD PRODUCT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    await createProduct({
      name: name.trim(),
      price: Number(price) || 0,
      stock: Number(stock) || 0,
    });

    toast.success("Product added successfully!");
    setName("");
    setPrice("");
    setStock("");
    setCurrentPage(1);
    loadProducts();
  };

  /* ================= EDIT PRODUCT ================= */
  const handleEdit = (product) => setEditingProduct({ ...product });

  const handleUpdate = async (updated) => {
    await updateProduct(editingProduct.id, {
      name: (updated.name || "").trim(),
      price: Number(updated.price) || 0,
      stock: Number(updated.stock) || 0,
    });

    toast.success("Product updated successfully!");
    setEditingProduct(null);
    loadProducts();
  };

  /* ================= DELETE PRODUCT ================= */
  const confirmDelete = async () => {
    await deleteProduct(deleteTarget.id);
    toast.success("Product deleted successfully!");
    setDeleteTarget(null);
    loadProducts();
  };

  /* ================= FILTER, SORT & PAGINATION ================= */
  const filteredProducts = products
    .filter((p) => (p.name || "").toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (!sortConfig) return 0;
      const { key, direction } = sortConfig;
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID").format(Number(value) || 0);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  return (
    <Layout>
      <Toaster position="top-right" reverseOrder={false} />

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <p className="text-sm text-gray-500">
          Manage your inventory efficiently
        </p>
      </div>

      {/* SEARCH & ADD FORM */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <input
          className="border border-gray-300 rounded-lg p-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Search product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto"
        >
          <input
            className="border border-gray-300 rounded-lg p-2 w-full sm:w-40 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="border border-gray-300 rounded-lg p-2 w-full sm:w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            className="border border-gray-300 rounded-lg p-2 w-full sm:w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            type="number"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            Add
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-200">
        {loading ? (
          <p className="p-4 text-gray-500">Loading...</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["name", "price", "stock"].map((key) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="px-4 py-2 text-left text-sm font-medium text-gray-600 cursor-pointer select-none hover:text-indigo-600"
                  >
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                    {sortConfig?.key === key ? (
                      sortConfig.direction === "asc" ? " ▲" : " ▼"
                    ) : null}
                  </th>
                ))}
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    No products found.
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((p) => (
                  <tr
                    key={p.id}
                    className={
                      p.stock <= LOW_STOCK_THRESHOLD
                        ? "bg-red-50"
                        : "bg-white"
                    }
                  >
                    <td className="px-4 py-2 text-gray-700">{p.name}</td>
                    <td className="px-4 py-2 text-gray-700">
                      Rp {formatRupiah(p.price)}
                    </td>
                    <td className="px-4 py-2 text-gray-700">{p.stock}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="text-indigo-600 hover:underline mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget(p)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 border rounded-lg transition ${
                currentPage === i + 1
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* MODALS */}
      <EditProductModal
        isOpen={!!editingProduct}
        product={editingProduct}
        onClose={() => setEditingProduct(null)}
        onSubmit={handleUpdate}
      />

      <ConfirmDeleteModal
        isOpen={!!deleteTarget}
        productName={deleteTarget?.name}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </Layout>
  );
}
