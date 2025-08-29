import React, { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";

import CompanyHeader from "./components/CompanyHeader.jsx";
import PartyBlocks from "./components/PartyBlocks.jsx";
import InvoiceTable from "./components/InvoiceTable.jsx";
import Totals from "./components/Totals.jsx";

export default function App() {
  const emptyRow = { desc: "", units: 0, price: 0, discount: 0 };
  const [rows, setRows] = useState(Array(20).fill(emptyRow));

  const [company, setCompany] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    postal: "",
    country: "",
  });

  const [payable, setPayable] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    postal: "",
    country: "",
  });

  // Calculate line total for each row
  const calcLineTotal = (row) => {
    const units = parseFloat(row.units) || 0;
    const price = parseFloat(row.price) || 0;
    const discount = parseFloat(row.discount) || 0;
    const subtotal = units * price;
    return subtotal - subtotal * (discount / 100);
  };

  // Subtotal, tax, total
  const subtotal = rows.reduce((acc, row) => acc + calcLineTotal(row), 0);
  const taxRate = 15;
  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  // ref for printing
  const invoiceRef = useRef();

  // React-to-print
  const handlePrint = useReactToPrint({
    content: () => invoiceRef.current,
    documentTitle: "Invoice",
  });

  // Generate PDF via Flask
  const handleGeneratePDF = async () => {
    const payload = {
      company,
      payable,
      items: rows,
      tax_rate: taxRate,
    };

    try {
      const res = await fetch("http://localhost:5001/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "invoice.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error("PDF generation error:", err);
    }
  };

  return (
    <div className="bg-beige min-h-screen p-8 text-gray-900">
      <div className="max-w-4xl mx-auto" ref={invoiceRef}>
        {/* Header: Company info */}
        <CompanyHeader company={company} setCompany={setCompany} />

        {/* Invoice to / Payable */}
        <PartyBlocks invoiceTo={company} payable={payable} setPayable={setPayable} />

        {/* Invoice table */}
        <InvoiceTable rows={rows} setRows={setRows} calcLineTotal={calcLineTotal} />

        {/* Totals */}
        <Totals subtotal={subtotal} taxRate={taxRate} />
      </div>

      {/* Actions */}
      <div className="mt-6 text-right space-x-2">
        <button
          onClick={handlePrint}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Print Screen
        </button>
        <button
          onClick={handleGeneratePDF}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Generate PDF
        </button>
      </div>
    </div>
  );
}
