const express = require("express");
const { calculateQuote } = require("./quote");

const app = express();
app.use(express.json());

//this post returns quote based on car value and risk rating
app.post("/quote", (req, res) => {
  const { car_value, risk_rating } = req.body || {};
  const result = calculateQuote(car_value, risk_rating);

  if (result.error) {
    return res.status(400).json(result);
  }
  return res.status(200).json(result);
});
//this uses error handler for JSON parse errors
app.use((err, req, res, _next) => {
  const status = err.type === "entity.parse.failed" ? 400 : 500;
  res.status(status).json({ error: "there is an error" });
});

module.exports = app;
