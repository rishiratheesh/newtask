const Sidebar = () => {
  return (
    <div style={{
      width: "220px",
      background: "#1e293b",
      color: "white",
      padding: "20px",
      minHeight: "100vh"
    }}>
      <h2>Finance App</h2>
      <ul style={{ listStyle: "none", padding: 0, marginTop: "30px" }}>
        <li style={{ marginBottom: "15px" }}>Dashboard</li>
        <li style={{ marginBottom: "15px" }}>Transactions</li>
        <li style={{ marginBottom: "15px" }}>Reports</li>
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;
