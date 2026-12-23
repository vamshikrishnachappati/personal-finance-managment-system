import { useState, useEffect } from "react";
import API from "./services/api";
import "./Bills.css";
function Bills() {
  const [billName, setBillName] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [bills, setBills] = useState([]);

  const fetchBills = async () => {
    try {
      const response = await API.get("/bills/");
      setBills(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/bills/", {
        bill_name: billName,
        category: category,
        amount: Number(amount),
        due_date: `${dueDate}T00:00:00`,
      });

      alert("Bill added successfully!");

      setBillName("");
      setCategory("");
      setAmount("");
      setDueDate("");

      fetchBills();
    } catch (error) {
      console.log(error);
      alert("Failed to add bill");
    }
  };

  const markAsPaid = async (billId) => {
    try {
      await API.put(`/bills/${billId}/pay`);

      alert("Bill marked as Paid!");

      fetchBills();
    } catch (error) {
      console.log(error);
      alert("Failed to update bill");
    }
  };

  // Separate pending and paid bills
  const pendingBills = bills.filter((bill) => bill.status === "Pending");

  const paidBills = bills.filter((bill) => bill.status === "Paid");

  // Upcoming bills due within 7 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingBills = pendingBills.filter((bill) => {
    const due = new Date(bill.due_date);
    due.setHours(0, 0, 0, 0);

    const daysLeft = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

    return daysLeft >= 0 && daysLeft <= 7;
  });

  const getBillStatus = (date) => {
    const due = new Date(date);
    due.setHours(0, 0, 0, 0);

    if (due < today) {
      return "Overdue";
    }

    const daysLeft = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

    if (daysLeft === 0) return "Due Today";
    if (daysLeft <= 7) return `Due in ${daysLeft} days`;

    return "Upcoming";
  };

  return (
    <div className="bills-page">
      <h1>Bills Management</h1>

      <h2>Add Bill</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Bill Name"
          value={billName}
          onChange={(e) => setBillName(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <br />
        <br />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">Add Bill</button>
      </form>

      <hr />

      <h2>Upcoming Bill Reminders</h2>

      {upcomingBills.length === 0 ? (
        <p>No upcoming bills within 7 days.</p>
      ) : (
        upcomingBills.map((bill) => (
          <div key={bill.id}>
            <h3>{bill.bill_name}</h3>
            <p>Amount: ₹{Number(bill.amount).toFixed(2)}</p>
            <p>Due Date: {new Date(bill.due_date).toLocaleDateString()}</p>
            <p>{getBillStatus(bill.due_date)}</p>
          </div>
        ))
      )}

      <hr />

      <h2>Pending Bills</h2>

      {pendingBills.length === 0 ? (
        <p>No pending bills.</p>
      ) : (
        pendingBills.map((bill) => (
          <div key={bill.id}>
            <h3>{bill.bill_name}</h3>
            <p>Category: {bill.category}</p>
            <p>Amount: ₹{Number(bill.amount).toFixed(2)}</p>
            <p>Due Date: {new Date(bill.due_date).toLocaleDateString()}</p>
            <p>Status: {getBillStatus(bill.due_date)}</p>

            <button onClick={() => markAsPaid(bill.id)}>Mark as Paid</button>
          </div>
        ))
      )}

      <hr />

      <h2>Paid Bills History</h2>

      {paidBills.length === 0 ? (
        <p>No paid bills yet.</p>
      ) : (
        paidBills.map((bill) => (
          <div key={bill.id}>
            <h3>{bill.bill_name}</h3>
            <p>Category: {bill.category}</p>
            <p>Amount: ₹{Number(bill.amount).toFixed(2)}</p>
            <p>Due Date: {new Date(bill.due_date).toLocaleDateString()}</p>
            <p>Status: Paid</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Bills;
