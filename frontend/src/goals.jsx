import { useState, useEffect } from "react";
import API from "./services/api";
import "./Goals.css";

function Goals() {
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [savedAmount, setSavedAmount] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [goals, setGoals] = useState([]);

  const addGoal = async (e) => {
    e.preventDefault();

    try {
      await API.post("/goals/", {
        goal_name: goalName,
        target_amount: targetAmount,
        saved_amount: savedAmount || 0,
        target_date: `${targetDate}T00:00:00`,
      });

      alert("Goal added successfully!");

      setGoalName("");
      setTargetAmount("");
      setSavedAmount("");
      setTargetDate("");

      fetchGoals();
    } catch (error) {
      console.log(error);
      alert("Failed to add goal");
    }
  };

  const fetchGoals = async () => {
    try {
      const response = await API.get("/goals/");
      setGoals(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const updateGoal = async (goalId, amount) => {
    if (!amount || Number(amount) < 0) {
      alert("Please enter a valid saved amount");
      return;
    }

    try {
      await API.put(`/goals/${goalId}/update?saved_amount=${amount}`);

      alert("Goal updated successfully!");
      fetchGoals();
    } catch (error) {
      console.log(error);
      alert("Failed to update goal");
    }
  };

  return (
    <div className="goals-page">
      {/* Header */}
      <div className="goals-header">
        <div>
          <p className="section-label">FINANCIAL PLANNING</p>
          <h1>Goals Management</h1>
          <p className="page-description">
            Set your financial goals and track your savings progress.
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="goals-summary">
        <div className="goal-summary-card">
          <span>Total Goals</span>
          <h2>{goals.length}</h2>
        </div>

        <div className="goal-summary-card">
          <span>Completed Goals</span>
          <h2>{goals.filter((goal) => goal.status === "Completed").length}</h2>
        </div>

        <div className="goal-summary-card">
          <span>Active Goals</span>
          <h2>{goals.filter((goal) => goal.status !== "Completed").length}</h2>
        </div>
      </div>

      {/* Add Goal */}
      <div className="add-goal-section">
        <div className="goal-section-heading">
          <h2>Create New Goal</h2>
          <p>Define your savings target and deadline.</p>
        </div>

        <form onSubmit={addGoal} className="goal-form">
          <div className="form-group">
            <label>Goal Name</label>
            <input
              type="text"
              placeholder="Example: Buy a Laptop"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Target Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter target amount"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Initial Saved Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter saved amount"
              value={savedAmount}
              onChange={(e) => setSavedAmount(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Target Date</label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="add-goal-btn">
            Create Goal
          </button>
        </form>
      </div>

      {/* My Goals */}
      <div className="my-goals-section">
        <div className="goal-section-heading">
          <h2>My Financial Goals</h2>
          <p>Monitor your savings and track your progress.</p>
        </div>

        {goals.length === 0 ? (
          <p className="empty-goals">
            No goals created yet. Start by creating your first goal.
          </p>
        ) : (
          <div className="goals-grid">
            {goals.map((goal) => {
              const progress = Math.min(
                (Number(goal.saved_amount) / Number(goal.target_amount)) * 100,
                100,
              );

              return (
                <div className="goal-card" key={goal.id}>
                  <div className="goal-card-header">
                    <h3>{goal.goal_name}</h3>

                    <span
                      className={
                        goal.status === "Completed"
                          ? "goal-status completed-status"
                          : "goal-status active-status"
                      }
                    >
                      {goal.status}
                    </span>
                  </div>

                  <div className="goal-amount-details">
                    <div>
                      <span>Saved Amount</span>
                      <h2>₹{Number(goal.saved_amount).toFixed(2)}</h2>
                    </div>

                    <div className="target-amount">
                      <span>Target Amount</span>
                      <h3>₹{Number(goal.target_amount).toFixed(2)}</h3>
                    </div>
                  </div>

                  <div className="goal-progress-heading">
                    <span>Overall Progress</span>
                    <strong>{progress.toFixed(1)}%</strong>
                  </div>

                  <div className="goal-progress-bar">
                    <div
                      className="goal-progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="goal-target-date">
                    Target Date:{" "}
                    {new Date(goal.target_date).toLocaleDateString()}
                  </p>

                  <div className="update-savings">
                    <label>Update Saved Amount (₹)</label>

                    <div className="update-goal-controls">
                      <input
                        type="number"
                        placeholder="Enter new saved amount"
                        id={`amount-${goal.id}`}
                        min="0"
                        step="0.01"
                      />

                      <button
                        onClick={() => {
                          const amount = document.getElementById(
                            `amount-${goal.id}`,
                          ).value;

                          updateGoal(goal.id, amount);
                        }}
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Goals;
