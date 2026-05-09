import React, { useState } from "react";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const years = Array.from({ length: 21 }, (_, i) => 2020 + i);
const categories = ["Housing","Food","Transportation","Bills","Miscellaneous"];

export default function ExpenseForm({ month, year, setMonth, setYear, onAddExpense }) {
  const [category, setCategory] = useState(categories[0]);
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      alert("Enter a valid amount");
      return;
    }
    onAddExpense(category, value);
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="inputs-container">
        <div className="input-group">
          <label>Month</label>
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            {months.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="input-group">
          <label>Year</label>
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <div className="input-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="input-group">
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
      </div>

      <button type="submit">Add Expense</button>
    </form>
  );
}