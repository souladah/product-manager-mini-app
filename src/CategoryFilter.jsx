import React from 'react';

function CategoryFilter({ category, setCategory }) {
    const categories = ["all", "electronics", "jewelery"];

    return (
        <div className="mb-6">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 mr-2 rounded text-white ${category === cat ? "bg-black" : "bg-gray-400"
                        }`}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;
