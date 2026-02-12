import { useState } from "react";
import productsData from "./data";

function App() {
  // ============================
  // STATES
  // ============================
  const [products, setProducts] = useState(productsData);
  const [searchId, setSearchId] = useState("");
  const [category, setCategory] = useState("all");

  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [addedTitle, setAddedTitle] = useState("");
  const [addedCategory, setAddedCategory] = useState("");

  // ============================
  // ADD PRODUCT
  // ============================
  const ajout = () => {
    if (!addedTitle || !addedCategory) return;

    const newProduct = {
      id: products.length + 1,
      title: addedTitle,
      category: addedCategory,
    };

    setProducts([...products, newProduct]);
    setAddedTitle("");
    setAddedCategory("");
    setIsAdding(false);
  };

  // ============================
  // DELETE PRODUCT
  // ============================
  const Delete = (id) => {
    const newProducts = products.filter((p) => p.id !== id);
    setProducts(newProducts);
  };

  // ============================
  // EDIT PRODUCT
  // ============================
  const editing = (id) => {
    const productToEdit = products.find((p) => p.id === id);
    setEditingProduct(productToEdit);
    setIsEditing(true);
  };

  const saveChange = () => {
    const updatedProducts = products.map((p) =>
      p.id === editingProduct.id ? editingProduct : p
    );

    setProducts(updatedProducts);
    setIsEditing(false);
    setEditingProduct(null);
  };

  // ============================
  // FILTERS
  // ============================
  const filteredBySearch =
    searchId === ""
      ? products
      : products.filter((p) => p.id === Number(searchId));

  const filteredByCategory =
    category === "all"
      ? filteredBySearch
      : filteredBySearch.filter((p) => p.category === category);

  const finalProducts = filteredByCategory;

  // ============================
  // JSX
  // ============================
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Product Manager
      </h2>

      {/* Add Button */}
      <button
        className="bg-green-500 text-white px-4 py-2 rounded mb-6"
        onClick={() => setIsAdding(true)}
      >
        Ajouter un produit
      </button>

      {/* Search */}
      <div className="flex gap-2 mb-6">
        <input
          type="number"
          placeholder="Search by ID"
          className="border p-2 rounded w-40"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button
          className="bg-red-500 text-white px-4 rounded"
          onClick={() => setSearchId("")}
        >
          Reset
        </button>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <button
  onClick={() => setCategory("all")}
  className={
    "px-4 py-2 mr-2 rounded text-white " + (category === "all" ? "bg-black" : "bg-gray-400")
  }
>
  all
</button>


        <button
          onClick={() => setCategory("electronics")}
          className={"px-4 py-2 mr-2 rounded text-white " + (category === "electronics" ? "bg-black" : "bg-gray-400")}
        >
          electronics
        </button>
        <button
          onClick={() => setCategory("jewelery")}
          className={"px-4 py-2 rounded text-white " + (category === "jewelery" ? "bg-black" : "bg-gray-400")}
        >
          jewelery
        </button>
      </div>

      {/* Table */}
      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {finalProducts.length > 0 ? (
            finalProducts.map((product) => (
              <tr key={product.id} className="text-center">
                <td className="border p-2">{product.id}</td>
                <td className="border p-2">{product.title}</td>
                <td className="border p-2">{product.category}</td>
                <td className="border p-2">
                  <button
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                    onClick={() => editing(product.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => Delete(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                Aucun produit trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ================= EDIT MODAL ================= */}
      {isEditing && editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4 text-center">
              Edit Product
            </h3>

            <input
              type="text"
              className="border p-2 w-full mb-3 rounded"
              value={editingProduct.title}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  title: e.target.value,
                })
              }
            />

            <select
              className="border p-2 w-full mb-4 rounded"
              value={editingProduct.category}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  category: e.target.value,
                })
              }
            >
              <option value="electronics">electronics</option>
              <option value="jewelery">jewelery</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-400 text-white rounded"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded"
                onClick={saveChange}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= ADD MODAL ================= */}
      {isAdding && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4 text-center">
              Ajouter un produit
            </h3>

            <input
              type="text"
              placeholder="Title"
              className="border p-2 w-full mb-3 rounded"
              value={addedTitle}
              onChange={(e) => setAddedTitle(e.target.value)}
            />

            <select
              className="border p-2 w-full mb-4 rounded"
              value={addedCategory}
              onChange={(e) => setAddedCategory(e.target.value)}
            >
              <option value="">-- Sélectionner la catégorie --</option>
              <option value="electronics">electronics</option>
              <option value="jewelery">jewelery</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-400 text-white rounded"
                onClick={() => setIsAdding(false)}
              >
                Annuler
              </button>
              <button
                className="px-4 py-2 bg-green-500 text-white rounded"
                onClick={ajout}
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App; 