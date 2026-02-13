const SummaryCard = ({ title, amount, color }) => {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "25px",
        borderRadius: "15px",
        width: "280px",
        boxShadow: "0px 4px 20px rgba(0,0,0,0.3)",
        color: "white",
        borderLeft: `6px solid ${color}`
      }}
    >
      <p style={{ opacity: 0.7 }}>{title}</p>
      <h2 style={{ marginTop: "10px" }}>₹ {amount}</h2>
    </div>
  );
};

export default SummaryCard;
