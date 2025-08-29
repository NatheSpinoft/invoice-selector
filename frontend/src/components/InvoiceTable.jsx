import React from "react";

export default function InvoiceTable({ rows, setRows, calcLineTotal }) {
  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i] = { ...updated[i], [field]: value };
    setRows(updated);
  };

  return (
    <table className="w-full border-collapse border mb-6">
      <thead>
        <tr className="bg-beige-dark">
          <th className="border p-2 text-left">Description</th>
          <th className="border p-2">Units</th>
          <th className="border p-2">Price</th>
          <th className="border p-2">Discount %</th>
          <th className="border p-2">Line Total</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            <td className="border p-2">
              <input
                type="text"
                className="w-full p-1"
                value={row.desc}
                onChange={(e) => handleChange(i, "desc", e.target.value)}
              />
            </td>
            <td className="border p-2">
              <input
                type="number"
                className="w-full p-1 text-right"
                value={row.units}
                onChange={(e) => handleChange(i, "units", e.target.value)}
              />
            </td>
            <td className="border p-2">
              <input
                type="number"
                className="w-full p-1 text-right"
                value={row.price}
                onChange={(e) => handleChange(i, "price", e.target.value)}
              />
            </td>
            <td className="border p-2">
              <input
                type="number"
                className="w-full p-1 text-right"
                value={row.discount}
                onChange={(e) => handleChange(i, "discount", e.target.value)}
              />
            </td>
            <td className="border p-2 text-right font-mono">
              {calcLineTotal(row).toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
