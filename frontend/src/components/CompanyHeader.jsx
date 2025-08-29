import React, { useState, useEffect } from "react";
import axios from "axios";

export default function CompanyHeader({ selectedCompany, setSelectedCompany }) {
  const [company, setCompany] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    postal: "",
    country: "",
  });
  const [savedCompanies, setSavedCompanies] = useState([]);

  // Fetch saved companies from backend
  const fetchCompanies = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5001/companies");
      setSavedCompanies(res.data);
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Save company to backend
  const handleSave = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5001/companies", {
        name: company.name,
        address: company.address,
        city: company.city,
        state: company.state,
        postal_code: company.postal, // match backend field
        country: company.country,
      });
      // Clear form after saving
      setCompany({
        name: "",
        address: "",
        city: "",
        state: "",
        postal: "",
        country: "",
      });
      // Refresh saved companies
      fetchCompanies();
      // Optionally select the newly saved company
      const newCompany = { id: res.data.id, ...company };
      setSelectedCompany(newCompany);
    } catch (err) {
      console.error("Error saving company:", err);
    }
  };

  // Select saved company
  const handleSelect = (e) => {
    const companyId = parseInt(e.target.value);
    const c = savedCompanies.find(c => c.id === companyId);
    if (c) setSelectedCompany(c);
  };

  return (
    <div className="mb-6">
      {/* Company form */}
      <input
        type="text"
        placeholder="Company Name"
        className="block w-full p-2 border rounded mb-2"
        value={company.name}
        onChange={(e) => setCompany({ ...company, name: e.target.value })}
      />
      <textarea
        placeholder="Address"
        className="block w-full p-2 border rounded mb-2"
        value={company.address}
        onChange={(e) => setCompany({ ...company, address: e.target.value })}
      />
      <div className="grid grid-cols-3 gap-2">
        <input
          type="text"
          placeholder="City"
          className="p-2 border rounded"
          value={company.city}
          onChange={(e) => setCompany({ ...company, city: e.target.value })}
        />
        <input
          type="text"
          placeholder="State/Province"
          className="p-2 border rounded"
          value={company.state}
          onChange={(e) => setCompany({ ...company, state: e.target.value })}
        />
        <input
          type="text"
          placeholder="Postal Code"
          className="p-2 border rounded"
          value={company.postal}
          onChange={(e) => setCompany({ ...company, postal: e.target.value })}
        />
      </div>
      <input
        type="text"
        placeholder="Country"
        className="mt-2 block w-full p-2 border rounded"
        value={company.country}
        onChange={(e) => setCompany({ ...company, country: e.target.value })}
      />

      {/* Save button */}
      <button
        onClick={handleSave}
        className="mt-2 bg-beige-200 px-4 py-2 rounded hover:bg-beige-300"
      >
        Save Company
      </button>

      {/* Select saved companies */}
      {savedCompanies.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold mb-2">Select Saved Company:</h3>
          <select
            className="w-full p-2 border rounded"
            value={selectedCompany ? selectedCompany.id : ""}
            onChange={handleSelect}
          >
            <option value="">-- Select a company --</option>
            {savedCompanies.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} - {c.city}, {c.state}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
