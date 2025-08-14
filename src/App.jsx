import { useState } from "react";
import { dates } from "./dates.js";
import { OpenAI } from "openai/client.js";
function App() {
  const [input, setInput] = useState("");
  const [stocks, setStocks] = useState([]);

  function handleChange(event) {
    setInput(event.target.value);
    console.log(input);
  }

  function handleAdd() {
    if (input.length > 1 && stocks.length < 3) {
      setStocks((prev) => [...prev, input.toUpperCase()]);
      setInput("");
    }
  }

  async function fetchStockData() {
    const apiKey = import.meta.env.VITE_POLYGON_API_KEY;
    const stockData = await Promise.all(
      stocks.map(async (stock) => {
        const res = await fetch(
          `https://api.polygon.io/v2/aggs/ticker/${stock}/range/1/day/${dates.startDate}/${dates.endDate}?adjusted=true&sort=asc&limit=120&apiKey=${apiKey}`
        );
        const data = await res.json();
        return JSON.stringify(data);
      })
    );
    console.log(stockData.join(""));
    generateReport(stockData.join(""));
  }

  async function generateReport(stockData) {
    const input = [
      {
        role: "developer",
        content:
          "You will be given share price data for the past 3 days for multiple stocks. Analyze the data to identify trends for each stock. Based on your analysis, provide a short (around 150 words) and simple-to-understand report advising whether to buy, hold, or sell each stock. Include a brief reason for each recommendation, focusing on clear patterns (e.g., upward trend, downward trend, stability). Avoid technical jargon - keep it beginner-friendly.",
      },
      {
        role: "user",
        content: stockData,
      },
    ];
    const client = new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_API_KEY,
      dangerouslyAllowBrowser: true,
    });
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: input,
    });
    console.log(response.output_text);
  }
  return (
    <main>
      <h1>Stockhelp</h1>
      <p>
        Add up to 3 stock tickers below to get a super accurate stock
        predictions report
      </p>
      <input
        type="text"
        name="stock-name"
        value={input}
        onChange={handleChange}
      />
      <button className="add-btn" onClick={handleAdd}>
        Add
      </button>
      <div className="tickers">
        {stocks.length > 0 ? (
          <ul>
            {stocks.map((stock, index) => (
              <li key={index}>{stock}</li>
            ))}
          </ul>
        ) : (
          "Your tickers will appear here"
        )}
      </div>
      <button
        className="generate-btn"
        disabled={stocks.length < 2}
        onClick={fetchStockData}
      >
        Generate Report
      </button>
      <p className="report"></p>
    </main>
  );
}

export default App;
