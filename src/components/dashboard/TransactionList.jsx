const TransactionList = ({ transactions }) => {
  return (
    <div style={{
      background: "#1e293b",
      padding: "20px",
      borderRadius: "15px",
      marginTop: "40px",
      color: "white"
    }}>
      <h3>Recent Transactions</h3>

      {transactions.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "15px",
            borderBottom: "1px solid #334155",
            paddingBottom: "10px"
          }}
        >
          <span>{item.title}</span>
          <span style={{ color: item.type === "income" ? "#22c55e" : "#ef4444" }}>
            ₹ {item.amount}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
