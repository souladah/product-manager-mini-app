function EditModal({ product, setProduct, onClose, onSave }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-full max-w-md">
        <h3 className="text-xl font-bold mb-4 text-center">
          Edit Product
        </h3>

        <input
          type="text"
          className="border p-2 w-full mb-3 rounded"
          value={product.title}
          onChange={(e) =>
            setProduct({ ...product, title: e.target.value })
          }
        />

        <select
          className="border p-2 w-full mb-4 rounded"
          value={product.category}
          onChange={(e) =>
            setProduct({ ...product, category: e.target.value })
          }
        >
          <option value="electronics">electronics</option>
          <option value="jewelery">jewelery</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 bg-gray-400 text-white rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded"
            onClick={onSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditModal;
