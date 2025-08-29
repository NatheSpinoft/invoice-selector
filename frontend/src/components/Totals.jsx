import React from "react";

export default function Totals({ subtotal, taxRate }) {
  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  return (
    <div className="flex justify-end">
      <table className="w-1/3 border-collapse border">
        <tbody>
          <tr>
            <td className="border p-2 text-right font-semibold">Subtotal</td>
            <td className="border p-2 text-right font-mono">{subtotal.toFixed(2)}</td>
          </tr>
          <tr>
            <td className="border p-2 text-right font-semibold">Tax {taxRate}%</td>
            <td className="border p-2 text-right font-mono">{tax.toFixed(2)}</td>
          </tr>
          <tr>
            <td className="border p-2 text-right font-bold">Total</td>
            <td className="border p-2 text-right font-bold font-mono">{total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
