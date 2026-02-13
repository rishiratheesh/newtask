import { useState } from "react";

const AddTransaction = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount) return;

    onAdd({
      title,
      amount: Number(amount),
      type,
    });

    setTitle("");
    setAmount("");
  };

  return (
    <div style={{
      background: "#1e293b",
      padding: "20px",
      borderRadius: "15px",
      marginTop: "40px",
      color: "white"
    }}>
      <h3>Add Transaction</h3>

      <form onSubmit={handleSubmit} style={{ marginTop: "15px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit" style={{ padding: "8px 15px" }}>
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
