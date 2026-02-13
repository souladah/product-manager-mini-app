import { useState } from "react";
import productsData from "./data";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ProductTable from "./ProductTable";
import AddModal from "./AddModal";
import EditModal from "./EditModal";



function App() {
  const [products, setProducts] = useState(productsData);
  const [searchId, setSearchId] = useState("");
  const [category, setCategory] = useState("all");

  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // ================= ADD =================
  const addProduct = (title, category) => {
    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1,
      title,
      category,
    };

    setProducts([...products, newProduct]);
    setIsAdding(false);
  };

  // ================= DELETE =================
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // ================= EDIT =================
  const startEdit = (product) => {
    setEditingProduct(product);
    setIsEditing(true);
  };

  const saveEdit = () => {
    const updated = products.map((p) =>
      p.id === editingProduct.id ? editingProduct : p
    );

    setProducts(updated);
    setIsEditing(false);
    setEditingProduct(null);
  };

  // ================= FILTER =================
  const filteredProducts = products
    .filter((p) => (searchId === "" ? true : p.id === Number(searchId)))
    .filter((p) => (category === "all" ? true : p.category === category));

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Product Manager</h2>

      <button
        className="bg-green-500 text-white px-4 py-2 rounded mb-6"
        onClick={() => setIsAdding(true)}
      >
        Ajouter un produit
      </button>

      <SearchBar searchId={searchId} setSearchId={setSearchId} />
      <CategoryFilter category={category} setCategory={setCategory} />

      <ProductTable
        products={filteredProducts}
        onDelete={deleteProduct}
        onEdit={startEdit}
      />

      {isAdding && (
        <AddModal onClose={() => setIsAdding(false)} onAdd={addProduct} />
      )}

      {isEditing && editingProduct && (
        <EditModal
          product={editingProduct}
          setProduct={setEditingProduct}
          onClose={() => setIsEditing(false)}
          onSave={saveEdit}
        />
      )}
    </div>
  );
}

export default App;
