import React from 'react';

function SearchBar({ searchId, setSearchId }) {
    return (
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
    );
}

export default SearchBar;
