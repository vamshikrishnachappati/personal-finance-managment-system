import { useState, useEffect } from "react";
import API from "./services/api";
import "./Expenses.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function Expenses() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const response = await API.get("/transactions/");
      setTransactions(response.data);
    } catch (error) {
      console.log("Error fetching transactions:", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const expenses = transactions.filter((t) => t.transaction_type === "Expense");

  const totalExpenses = expenses.reduce(
    (total, t) => total + Number(t.amount),
    0,
  );

  const totalIncome = transactions
    .filter((t) => t.transaction_type === "Income")
    .reduce((total, t) => total + Number(t.amount), 0);

  // Category-wise expenses
  const categoryExpenses = expenses.reduce((result, expense) => {
    const category = expense.category;
    result[category] = (result[category] || 0) + Number(expense.amount);
    return result;
  }, {});

  // Monthly income and expenses
  const monthlyData = [];

  for (let i = 11; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const monthTransactions = transactions.filter((t) => {
      const transactionDate = new Date(t.transaction_date);

      return (
        transactionDate.getMonth() === date.getMonth() &&
        transactionDate.getFullYear() === date.getFullYear()
      );
    });

    const income = monthTransactions
      .filter((t) => t.transaction_type === "Income")
      .reduce((total, t) => total + Number(t.amount), 0);

    const expense = monthTransactions
      .filter((t) => t.transaction_type === "Expense")
      .reduce((total, t) => total + Number(t.amount), 0);

    monthlyData.push({
      month: date.toLocaleString("en-US", { month: "short" }),
      Income: income,
      Expenses: expense,
    });
  }

  // Current month and previous month comparison
  const today = new Date();

  const currentMonthExpenses = expenses
    .filter((t) => {
      const date = new Date(t.transaction_date);
      return (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    })
    .reduce((total, t) => total + Number(t.amount), 0);

  const previousMonthDate = new Date(
    today.getFullYear(),
    today.getMonth() - 1,
    1,
  );

  const previousMonthExpenses = expenses
    .filter((t) => {
      const date = new Date(t.transaction_date);
      return (
        date.getMonth() === previousMonthDate.getMonth() &&
        date.getFullYear() === previousMonthDate.getFullYear()
      );
    })
    .reduce((total, t) => total + Number(t.amount), 0);

  const difference = currentMonthExpenses - previousMonthExpenses;

  const percentageChange =
    previousMonthExpenses > 0
      ? (Math.abs(difference) / previousMonthExpenses) * 100
      : null;

  return (
    <div className="expenses-page">
      {/* Header */}
      <div className="expenses-header">
        <div>
          <p className="section-label">FINANCIAL ANALYTICS</p>
          <h1>Expense Management</h1>
          <p className="page-description">
            Understand your spending and manage your money better.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="expense-summary">
        <div className="expense-summary-card">
          <p>Total Income</p>
          <h2>₹{totalIncome.toFixed(2)}</h2>
          <span>Overall earnings</span>
        </div>

        <div className="expense-summary-card">
          <p>Total Expenses</p>
          <h2>₹{totalExpenses.toFixed(2)}</h2>
          <span>Overall spending</span>
        </div>

        <div className="expense-summary-card">
          <p>Current Month</p>
          <h2>₹{currentMonthExpenses.toFixed(2)}</h2>
          <span>Monthly spending</span>
        </div>
      </div>

      {/* Monthly Comparison */}
      <div className="comparison-section">
        <div className="expense-section-heading">
          <h2>Month-on-Month Spending Comparison</h2>
          <p>Compare your current and previous month expenses.</p>
        </div>

        <div className="comparison-cards">
          <div className="comparison-card">
            <span>Current Month</span>
            <h2>₹{currentMonthExpenses.toFixed(2)}</h2>
          </div>

          <div className="comparison-card">
            <span>Previous Month</span>
            <h2>₹{previousMonthExpenses.toFixed(2)}</h2>
          </div>

          <div className="comparison-card">
            <span>Spending Change</span>

            {previousMonthExpenses === 0 ? (
              <h3 className="comparison-neutral">No comparison data</h3>
            ) : (
              <h3
                className={
                  difference > 0
                    ? "comparison-increased"
                    : difference < 0
                      ? "comparison-decreased"
                      : "comparison-neutral"
                }
              >
                {difference > 0
                  ? `Increased by ₹${difference.toFixed(2)}`
                  : difference < 0
                    ? `Decreased by ₹${Math.abs(difference).toFixed(2)}`
                    : "Spending unchanged"}
              </h3>
            )}

            {percentageChange !== null && (
              <p>{percentageChange.toFixed(1)}% change</p>
            )}
          </div>
        </div>
      </div>

      {/* Monthly Chart */}
      <div className="expense-chart-section">
        <div className="expense-section-heading">
          <h2>Monthly Income vs Expenses</h2>
          <p>Your financial activity over the last 12 months.</p>
        </div>

        <div className="expense-chart">
          <ResponsiveContainer width="100%" height={330}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#39372F" />
              <XAxis dataKey="month" stroke="#999991" />
              <YAxis stroke="#999991" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#171817",
                  border: "1px solid #A68D55",
                  borderRadius: "8px",
                  color: "#D6D5CF",
                }}
              />
              <Legend />
              <Bar dataKey="Income" fill="#B9C99B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Expenses" fill="#C18D78" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="category-section">
        <div className="expense-section-heading">
          <h2>Expense Breakdown</h2>
          <p>See where your money is being spent.</p>
        </div>

        {Object.keys(categoryExpenses).length === 0 ? (
          <p className="empty-expenses">No expense categories available.</p>
        ) : (
          <div className="category-grid">
            {Object.entries(categoryExpenses).map(([category, amount]) => (
              <div className="category-card" key={category}>
                <h3>{category}</h3>

                <h2>₹{amount.toFixed(2)}</h2>

                <p>
                  {totalExpenses > 0
                    ? ((amount / totalExpenses) * 100).toFixed(1)
                    : 0}
                  % of total expenses
                </p>

                <div className="category-progress">
                  <div
                    className="category-progress-fill"
                    style={{
                      width: `${
                        totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Expense History */}
      <div className="expense-history-section">
        <div className="expense-section-heading">
          <h2>Expense History</h2>
          <p>Your recorded expense transactions.</p>
        </div>

        {expenses.length === 0 ? (
          <p className="empty-expenses">No expense transactions available.</p>
        ) : (
          <div className="expense-history-list">
            {expenses.map((expense) => (
              <div className="expense-history-item" key={expense.id}>
                <div>
                  <h3>{expense.category}</h3>
                  <p>{expense.description || "No description"}</p>
                  <small>
                    {new Date(expense.transaction_date).toLocaleDateString()}
                  </small>
                </div>

                <h3 className="expense-history-amount">
                  -₹{Number(expense.amount).toFixed(2)}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Expenses;
