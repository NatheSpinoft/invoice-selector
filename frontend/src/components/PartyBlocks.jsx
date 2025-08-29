import React from "react";

export default function PartyBlocks({ invoiceTo, payable, setPayable }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPayable({ ...payable, [name]: value });
  };

  return (
    <div className="flex justify-between mb-6">
      {/* Invoice To block */}
      <div className="w-1/2 pr-2 border p-4 rounded bg-beige-100">
        <h2 className="font-bold mb-2">Invoice To:</h2>
        {invoiceTo ? (
          <div>
            <p>{invoiceTo.name}</p>
            <p>{invoiceTo.address}</p>
            <p>
              {invoiceTo.city}, {invoiceTo.state} {invoiceTo.postal}
            </p>
            <p>{invoiceTo.country}</p>
          </div>
        ) : (
          <p>No company selected</p>
        )}
      </div>

      {/* Payable To block */}
      <div className="w-1/2 pl-2 border p-4 rounded bg-beige-100">
        <h2 className="font-bold mb-2">Payable To:</h2>
        {["name", "address", "city", "state", "postal", "country"].map(
          (field) => (
            <input
              key={field}
              type="text"
              name={field}
              value={payable[field]}
              onChange={handleChange}
              placeholder={field.replace("_", " ").toUpperCase()}
              className="w-full border p-1 mb-1 rounded"
            />
          )
        )}
      </div>
    </div>
  );
}
