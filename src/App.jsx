import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseChart from "./components/ExpenseChart";
import "./App.css";

const initialExpenses = {
  Housing: 0,
  Food: 0,
  Transportation: 0,
  Bills: 0,
  Miscellaneous: 0,
};

function App() {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [expenses, setExpenses] = useState({ ...initialExpenses });

  // Set default month and year
  useEffect(() => {
    const now = new Date();
    setMonth(now.toLocaleString("default", { month: "long" }));
    setYear(now.getFullYear());
  }, []);

  // Load from localStorage when month or year changes
  useEffect(() => {
    if (month && year) {
      const saved = JSON.parse(localStorage.getItem(`${month}-${year}`)) || {
        ...initialExpenses,
      };
      setExpenses(saved);
    }
  }, [month, year]);

  // Save to localStorage whenever expenses change
  useEffect(() => {
    if (month && year) {
      localStorage.setItem(`${month}-${year}`, JSON.stringify(expenses));
    }
  }, [expenses, month, year]);

  const handleAddExpense = (category, amount) => {
    setExpenses((prev) => ({
      ...prev,
      [category]: prev[category] + amount,
    }));
  };

  return (
    <div className="container">
      <h1>Monthly Expense Tracker</h1>
      <ExpenseForm
        month={month}
        year={year}
        setMonth={setMonth}
        setYear={setYear}
        onAddExpense={handleAddExpense}
      />
      <ExpenseChart expenses={expenses} />
    </div>
  );
}

export default App;