
/// Dans Api car-Quote /// 




















// Saritas Api Car-Value ////
const express = require("express");
const { calculateCarValue } = require("./carValue");

const app = express();
app.use(express.json());
app.get("/", (req, res) => res.send("Car Value API is running")); // lets Express read JSON request bodies

app.post("/api/car-value", (req, res) => {
  try {
    const { model, year } = req.body;
    res.json({ car_value: calculateCarValue(model, year) });
  } catch {
    res.status(400).json({ error: "there is an error" });
  }
});





// If someone sends broken JSON, still reply in the spec's error format.
// Express needs all 4 params to treat this as an error handler, so keep _next.
app.use((err, req, res, _next) =>
  res.status(400).json({ error: "there is an error" }),
);

module.exports = app;
