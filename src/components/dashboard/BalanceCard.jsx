const BalanceCard = () => {
  return (
    <div style={{
      background: "#1e293b",
      padding: "25px",
      borderRadius: "15px",
      width: "280px",
      boxShadow: "0px 4px 20px rgba(0,0,0,0.3)",
      color: "white"
    }}>
      <p style={{ opacity: 0.7 }}>Total Balance</p>
      <h2 style={{ marginTop: "10px" }}>₹ 45,000</h2>
    </div>
  );
};

export default BalanceCard;
