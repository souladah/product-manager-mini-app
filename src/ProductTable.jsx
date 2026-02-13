import ProductRow from "./ProductRow";

function ProductTable({ products, onDelete, onEdit }) {
  return (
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
        {products.length > 0 ? (
          products.map(product => (
            <ProductRow
              key={product.id}
              product={product}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center p-4">
              Aucun produit trouvé
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default ProductTable;
