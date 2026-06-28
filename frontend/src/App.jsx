import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/transactions")
      .then((res) => setTransactions(res.data))
      .catch((err) => console.log(err));
  }, []);

  const summary = {
    Food: 0,
    Travel: 0,
    Salary: 0,
    Miscellaneous: 0,
  };

  transactions.forEach((t) => {
    const value = Math.abs(t.amount);
    if (summary[t.category] !== undefined) {
      summary[t.category] += value;
    }
  });

  const max = Math.max(...Object.values(summary), 1);

  return (
    <div className="app">

      <div className="header">
        <h1>💳 UPI Transaction Manager</h1>
        <p>Smart Banking Dashboard</p>
      </div>

      <div className="analytics">

        {Object.entries(summary).map(([cat, value]) => (
          <div className="analytics-card" key={cat}>

            <div className="analytics-top">
              <span>{cat}</span>
              <span>₹{value}</span>
            </div>

            <div className="progress">

              <div
                className="fill"
                style={{
                  width: `${(value / max) * 100}%`,
                }}
              ></div>

            </div>

          </div>
        ))}

      </div>

      <h2 className="section-title">Recent Transactions</h2>

      {transactions.map((t) => (
        <div className="card" key={t.id}>

          <div className="row">

            <div>
              <h3>{t.message}</h3>

              <p className="category">{t.category}</p>
            </div>

            <div
              className={
                t.amount < 0 ? "expense amount" : "income amount"
              }
            >
              ₹{t.amount}
            </div>

          </div>

          <select defaultValue={t.category}>
            <option>Food</option>
            <option>Travel</option>
            <option>Salary</option>
            <option>Miscellaneous</option>
          </select>

          {t.cashback && (
            <div className="cashback">
              🟢 Expected Savings ₹{Math.round(Math.abs(t.amount) * 0.1)}
            </div>
          )}

        </div>
      ))}

    </div>
  );
}

export default App;