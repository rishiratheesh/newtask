import { useState, useEffect } from "react";
import AddTransaction from "../components/dashboard/AddTransaction";
import TransactionChart from "../components/dashboard/TransactionChart";

const Dashboard = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    if (editIndex !== null) {
      const updated = [...transactions];
      updated[editIndex] = newTransaction;
      setTransactions(updated);
      setEditIndex(null);
    } else {
      setTransactions((prev) => [...prev, newTransaction]);
    }
  };

  const handleDelete = (index) => {
    setTransactions(transactions.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setEditIndex(index);
  };

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = income - expense;

  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter((item) => item.type === filter);

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Finance Dashboard</h1>

      {/* Summary Cards */}
      <div style={cardGrid}>
        <SummaryCard
          title="Total Balance"
          amount={balance}
          color="#3b82f6"
        />
        <SummaryCard
          title="Total Income"
          amount={income}
          color="#22c55e"
        />
        <SummaryCard
          title="Total Expense"
          amount={expense}
          color="#ef4444"
        />
      </div>

      <AddTransaction
        onAdd={handleAddTransaction}
        editData={editIndex !== null ? transactions[editIndex] : null}
      />

      {/* Filter Buttons */}
      <div style={filterContainer}>
        {["all", "income", "expense"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={filterBtn(filter === type)}
          >
            {type.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Transaction History */}
      <div style={historyCard}>
        <h2 style={{ marginBottom: "20px" }}>Transaction History</h2>

        {filteredTransactions.length === 0 ? (
          <p style={{ opacity: 0.6 }}>No transactions found</p>
        ) : (
          filteredTransactions.map((item, index) => (
            <div key={index} style={transactionRow}>
              <div>
                <div style={{ fontWeight: "600" }}>
                  {item.title}
                </div>
                <div style={categoryStyle}>
                  {item.category}
                </div>
              </div>

              <div
                style={{
                  color:
                    item.type === "income"
                      ? "#22c55e"
                      : "#ef4444",
                  fontWeight: "600",
                }}
              >
                ₹ {item.amount}
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleEdit(index)}
                  style={editBtn}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  style={deleteBtn}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <TransactionChart income={income} expense={expense} />
    </div>
  );
};

/* ---------------- Components ---------------- */


const SummaryCard = ({ title, amount, color }) => (
  <div
    style={{
      background: "#1e293b",
      padding: "25px",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
      borderTop: `4px solid ${color}`,
      minWidth: "250px",
      flex: "1",
    }}
  >
    <h4 style={{ opacity: 0.7 }}>{title}</h4>
    <h2 style={{ marginTop: "10px" }}>₹ {amount}</h2>
  </div>
);

/* ---------------- Styles ---------------- */

const containerStyle = {
  background: "linear-gradient(135deg, #0f172a, #1e293b)",
  minHeight: "100vh",
  padding: "40px 20px",
  color: "white",
  fontFamily: "Arial, sans-serif",
};

const titleStyle = {
  marginBottom: "40px",
  textAlign: "center",
  fontSize: "28px",
};

const cardGrid = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
  marginBottom: "40px",
};

const filterContainer = {
  margin: "30px 0",
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const filterBtn = (active) => ({
  padding: "10px 18px",
  border: "none",
  cursor: "pointer",
  borderRadius: "8px",
  background: active ? "#3b82f6" : "#334155",
  color: "white",
  fontWeight: "500",
  transition: "0.3s",
});

const historyCard = {
  background: "#1e293b",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
};

const transactionRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 0",
  borderBottom: "1px solid #334155",
  flexWrap: "wrap",
  gap: "15px",
};

const categoryStyle = {
  fontSize: "12px",
  opacity: 0.6,
};

const editBtn = {
  padding: "6px 12px",
  background: "#3b82f6",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "6px 12px",
  background: "#ef4444",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
};

export default Dashboard;
