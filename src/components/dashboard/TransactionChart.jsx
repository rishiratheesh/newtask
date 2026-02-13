import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const TransactionChart = ({ income, expense }) => {
  // Fake monthly data for professional look
  const data = [
    { month: "Jan", balance: 2000 },
    { month: "Feb", balance: 3500 },
    { month: "Mar", balance: 3000 },
    { month: "Apr", balance: 5000 },
    { month: "May", balance: 4200 },
    { month: "Jun", balance: income - expense },
  ];

  return (
    <div style={chartContainer}>
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ margin: 0 }}>Balance Trend</h2>
        <p style={{ opacity: 0.6, fontSize: "14px" }}>
          Monthly Financial Growth Overview
        </p>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
          <XAxis dataKey="month" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="balance"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const chartContainer = {
  marginTop: "60px",
  background: "#1e293b",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
};

export default TransactionChart;
