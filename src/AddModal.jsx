import { useState } from "react";

function AddModal({ onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const handleAdd = () => {
    if (!title || !category) return;
    onAdd(title, category);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-full max-w-md">
        <h3 className="text-xl font-bold mb-4 text-center">
          Ajouter un produit
        </h3>

        <input
          type="text"
          className="border p-2 w-full mb-3 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-4 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">-- Sélectionner --</option>
          <option value="electronics">electronics</option>
          <option value="jewelery">jewelery</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 bg-gray-400 text-white rounded"
            onClick={onClose}
          >
            Annuler
          </button>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded"
            onClick={handleAdd}
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddModal;
