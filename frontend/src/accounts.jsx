import { useState, useEffect } from "react";
import API from "./services/api";
import "./accounts.css";

function Accounts() {
  const [accountName, setAccountName] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");
  const [accounts, setAccounts] = useState([]);

  const fetchAccounts = async () => {
    try {
      const response = await API.get("/accounts/");
      setAccounts(response.data);
    } catch (error) {
      console.log("Error fetching accounts:", error);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/accounts/", {
        account_name: accountName,
        account_type: accountType,
        balance: Number(balance),
      });

      alert("Account added successfully!");

      setAccountName("");
      setAccountType("");
      setBalance("");

      fetchAccounts();
    } catch (error) {
      console.log(error);
      alert("Failed to add account");
    }
  };

  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.balance),
    0,
  );

  return (
    <div className="accounts-page">
      <header className="accounts-header">
        <div>
          <p className="accounts-eyebrow">FINANCIAL MANAGEMENT</p>
          <h1>Accounts</h1>
          <p>Manage all your bank accounts, cards and cash.</p>
        </div>
      </header>

      <section className="accounts-balance-card">
        <div>
          <p>TOTAL BALANCE</p>
          <h2>₹{totalBalance.toFixed(2)}</h2>
          <span>Combined balance across all accounts</span>
        </div>
        <div className="balance-symbol">₹</div>
      </section>

      <section className="accounts-form-section">
        <div className="accounts-section-heading">
          <p>ADD NEW</p>
          <h2>Add Account</h2>
        </div>

        <form onSubmit={handleSubmit} className="accounts-form">
          <div className="accounts-input-group">
            <label>Account / Card Name</label>
            <input
              type="text"
              placeholder="e.g. SBI Savings"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              required
            />
          </div>

          <div className="accounts-input-group">
            <label>Account Type</label>
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              required
            >
              <option value="">Select Account Type</option>
              <option value="Savings Account">Savings Account</option>
              <option value="Current Account">Current Account</option>
              <option value="Cash">Cash</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
            </select>
          </div>

          <div className="accounts-input-group">
            <label>Initial Balance (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              min="0"
              step="0.01"
              required
            />
          </div>

          <button type="submit" className="add-account-button">
            + Add Account
          </button>
        </form>
      </section>

      <section className="my-accounts-section">
        <div className="accounts-section-heading">
          <p>YOUR FINANCES</p>
          <h2>My Accounts</h2>
        </div>

        {accounts.length === 0 ? (
          <p className="accounts-empty">
            No accounts available. Add your first account above.
          </p>
        ) : (
          <div className="accounts-grid">
            {accounts.map((account) => (
              <div className="account-item-card" key={account.id}>
                <div className="account-item-top">
                  <span className="account-icon">₹</span>
                  <span className="account-type">{account.account_type}</span>
                </div>

                <h3>{account.account_name}</h3>

                <p>Available Balance</p>
                <h2>₹{Number(account.balance).toFixed(2)}</h2>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Accounts;
