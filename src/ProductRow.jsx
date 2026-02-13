function ProductRow({ product, onDelete, onEdit }) {
  return (
    <tr className="text-center">
      <td className="border p-2">{product.id}</td>
      <td className="border p-2">{product.title}</td>
      <td className="border p-2">{product.category}</td>
      <td className="border p-2">
        <button
          className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
          onClick={() => onEdit(product)}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded"
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ProductRow;
