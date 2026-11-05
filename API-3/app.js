const express = require("express");
const { calculateQuote } = require("./quote");

const app = express();
app.use(express.json());

app.post("/quote", (req, res) => {
  const { car_value, risk_rating } = req.body || {};
  const result = calculateQuote(car_value, risk_rating);

  if (result.error) {
    return res.status(400).json(result);
  }
  return res.status(200).json(result);
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: "there is an error" });
});

module.exports = app;
