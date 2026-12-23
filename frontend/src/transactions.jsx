import { useState, useEffect } from "react";
import API from "./services/api";
import "./Transactions.css";

function Transactions() {
  const [accountId, setAccountId] = useState("");
  const [transactionType, setTransactionType] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const fetchAccounts = async () => {
    try {
      const response = await API.get("/accounts/");
      setAccounts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await API.get("/transactions/");
      setTransactions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAccounts();
    fetchTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/transactions/", {
        account_id: Number(accountId),
        transaction_type: transactionType,
        category: category,
        amount: Number(amount),
        description: description,
      });

      alert("Transaction added successfully!");

      setAccountId("");
      setTransactionType("");
      setCategory("");
      setAmount("");
      setDescription("");

      fetchAccounts();
      fetchTransactions();
    } catch (error) {
      console.log(error);
      alert("Failed to add transaction");
    }
  };

  const exportTransactions = () => {
    if (transactions.length === 0) {
      alert("No transactions available to export");
      return;
    }

    const headers = [
      "ID",
      "Account ID",
      "Type",
      "Category",
      "Amount",
      "Description",
      "Date",
    ];

    const rows = transactions.map((transaction) => [
      transaction.id,
      transaction.account_id,
      transaction.transaction_type,
      transaction.category,
      transaction.amount,
      transaction.description || "",
      transaction.transaction_date,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "transaction_history.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="transactions-page">
      <div className="transactions-header">
        <div>
          <p className="section-label">FINANCIAL MANAGEMENT</p>
          <h1>Transactions</h1>
          <p className="page-description">
            Track and manage all your income and expenses.
          </p>
        </div>

        <button className="export-btn" onClick={exportTransactions}>
          Export Transactions
        </button>
      </div>

      <div className="transaction-form-card">
        <div className="card-heading">
          <h2>Add Transaction</h2>
          <p>Enter your transaction details below.</p>
        </div>

        <form onSubmit={handleSubmit} className="transaction-form">
          <div className="form-group">
            <label>Select Account</label>
            <select
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              required
            >
              <option value="">Choose Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.account_name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Transaction Type</label>
            <select
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
              required
            >
              <option value="">Choose Type</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              placeholder="Salary, Food, Shopping"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <input
              type="text"
              placeholder="Add a short description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button type="submit" className="add-transaction-btn">
            Add Transaction
          </button>
        </form>
      </div>

      <div className="transaction-history-section">
        <div className="history-heading">
          <div>
            <h2>Transaction History</h2>
            <p>All your recorded transactions.</p>
          </div>
          <span>{transactions.length} Records</span>
        </div>

        <div className="transaction-list">
          {transactions.length === 0 ? (
            <p className="empty-transactions">No transactions available yet.</p>
          ) : (
            transactions.map((transaction) => (
              <div className="transaction-item" key={transaction.id}>
                <div className="transaction-info">
                  <div className="transaction-icon">
                    {transaction.transaction_type === "Income" ? "+" : "−"}
                  </div>

                  <div>
                    <h3>{transaction.category}</h3>
                    <p>{transaction.description || "No description"}</p>
                    <small>{transaction.transaction_date}</small>
                  </div>
                </div>

                <div className="transaction-amount">
                  <span
                    className={
                      transaction.transaction_type === "Income"
                        ? "income-text"
                        : "expense-text"
                    }
                  >
                    {transaction.transaction_type === "Income" ? "+" : "-"}₹
                    {Number(transaction.amount).toFixed(2)}
                  </span>
                  <small>{transaction.transaction_type}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Transactions;
