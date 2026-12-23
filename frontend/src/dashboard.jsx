import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "./services/api";
import "./Dashboard.css";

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

function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [bills, setBills] = useState([]);
  const [goals, setGoals] = useState([]);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  const fetchDashboardData = async () => {
    try {
      const accountResponse = await API.get("/accounts/");
      setAccounts(accountResponse.data);

      const transactionResponse = await API.get("/transactions/");
      setTransactions(transactionResponse.data);

      const billResponse = await API.get("/bills/");
      setBills(billResponse.data);

      const goalResponse = await API.get("/goals/");
      setGoals(goalResponse.data);
    } catch (error) {
      console.log("Dashboard data error:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.balance),
    0,
  );

  const totalIncome = transactions
    .filter((t) => t.transaction_type === "Income")
    .reduce((total, t) => total + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter((t) => t.transaction_type === "Expense")
    .reduce((total, t) => total + Number(t.amount), 0);

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.transaction_date) - new Date(a.transaction_date))
    .slice(0, 5);

  const upcomingBills = bills
    .filter((bill) => bill.status === "Pending")
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

  const monthlyData = [];

  for (let i = 11; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const monthTransactions = transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.transaction_date);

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
      month: date.toLocaleString("en-US", {
        month: "short",
        year: "2-digit",
      }),
      Income: income,
      Expenses: expense,
    });
  }

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span>PF</span>
          <h2>PFMS</h2>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <button className="active" onClick={() => navigate("/dashboard")}>
            <span>◈</span> Dashboard
          </button>

          <button onClick={() => navigate("/accounts")}>
            <span>▣</span> Accounts
          </button>

          <button onClick={() => navigate("/transactions")}>
            <span>⇄</span> Transactions
          </button>

          <button onClick={() => navigate("/bills")}>
            <span>▤</span> Bills
          </button>

          <button onClick={() => navigate("/expenses")}>
            <span>▥</span> Expenses
          </button>

          <button onClick={() => navigate("/goals")}>
            <span>◎</span> Goals
          </button>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          ↪ Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-eyebrow">FINANCIAL OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="dashboard-description">
              Welcome back! Here's your financial summary.
            </p>
          </div>

          <div className="dashboard-date">
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </div>
        </header>

        {/* Summary Cards */}
        <section className="summary-grid">
          <div className="summary-card">
            <p>Total Balance</p>
            <h2>₹{totalBalance.toFixed(2)}</h2>
            <span>Across all accounts</span>
          </div>

          <div className="summary-card">
            <p>Total Income</p>
            <h2>₹{totalIncome.toFixed(2)}</h2>
            <span>All recorded income</span>
          </div>

          <div className="summary-card">
            <p>Total Expenses</p>
            <h2>₹{totalExpenses.toFixed(2)}</h2>
            <span>All recorded expenses</span>
          </div>
        </section>

        {/* Accounts */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">YOUR MONEY</p>
              <h2>My Accounts</h2>
            </div>
            <button onClick={() => navigate("/accounts")}>
              View Accounts →
            </button>
          </div>

          <div className="account-grid">
            {accounts.length === 0 ? (
              <p className="empty-message">
                No accounts available. Please add an account.
              </p>
            ) : (
              accounts.map((account) => (
                <div className="account-card" key={account.id}>
                  <p>{account.account_type}</p>
                  <h3>{account.account_name}</h3>
                  <h2>₹{Number(account.balance).toFixed(2)}</h2>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Chart */}
        <section className="dashboard-section chart-section">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">FINANCIAL ANALYSIS</p>
              <h2>Income vs Expenses</h2>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#383a35" />
                <XAxis dataKey="month" stroke="#aaa99f" />
                <YAxis stroke="#aaa99f" />
                <Tooltip
                  contentStyle={{
                    background: "#202120",
                    border: "1px solid #A68D55",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Legend />
                <Bar dataKey="Income" fill="#DCCB91" radius={[5, 5, 0, 0]} />
                <Bar dataKey="Expenses" fill="#A68D55" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Transactions and Bills */}
        <div className="dashboard-two-column">
          <section className="dashboard-section">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">LATEST ACTIVITY</p>
                <h2>Recent Transactions</h2>
              </div>
            </div>

            {recentTransactions.length === 0 ? (
              <p className="empty-message">No transactions available.</p>
            ) : (
              <div className="dashboard-list">
                {recentTransactions.map((transaction) => (
                  <div className="list-item" key={transaction.id}>
                    <div>
                      <h3>{transaction.category}</h3>
                      <p>{transaction.transaction_type}</p>
                      <small>
                        {new Date(
                          transaction.transaction_date,
                        ).toLocaleDateString()}
                      </small>
                    </div>

                    <strong
                      className={
                        transaction.transaction_type === "Income"
                          ? "income-text"
                          : "expense-text"
                      }
                    >
                      ₹{Number(transaction.amount).toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="dashboard-section">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">PAYMENT SCHEDULE</p>
                <h2>Upcoming Bills</h2>
              </div>
            </div>

            {upcomingBills.length === 0 ? (
              <p className="empty-message">No pending bills available.</p>
            ) : (
              <div className="dashboard-list">
                {upcomingBills.map((bill) => (
                  <div className="list-item" key={bill.id}>
                    <div>
                      <h3>{bill.bill_name}</h3>
                      <p>{bill.category}</p>
                      <small>
                        Due: {new Date(bill.due_date).toLocaleDateString()}
                      </small>
                    </div>

                    <strong className="bill-amount">
                      ₹{Number(bill.amount).toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Goals */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">FUTURE PLANNING</p>
              <h2>Goals Progress</h2>
            </div>
          </div>

          {goals.length === 0 ? (
            <p className="empty-message">No goals available.</p>
          ) : (
            <div className="goal-grid">
              {goals.map((goal) => {
                const progress =
                  Number(goal.target_amount) > 0
                    ? Math.min(
                        (Number(goal.saved_amount) /
                          Number(goal.target_amount)) *
                          100,
                        100,
                      )
                    : 0;

                return (
                  <div className="goal-card" key={goal.id}>
                    <h3>{goal.goal_name}</h3>

                    <div className="goal-amounts">
                      <span>₹{Number(goal.saved_amount).toFixed(2)}</span>
                      <span>₹{Number(goal.target_amount).toFixed(2)}</span>
                    </div>

                    <div className="goal-progress">
                      <div style={{ width: `${progress}%` }}></div>
                    </div>

                    <div className="goal-footer">
                      <span>{progress.toFixed(1)}% completed</span>
                      <span>{goal.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">
          Personal Finance Management System
          <span>CONNECT · MANAGE · GROW</span>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
