function calculateQuote(carValue, riskRating) {
  if (riskRating < 1 || riskRating > 5) {
    return { error: "there is an error" };
  }

  if (carValue < 0) {
    return { error: "there is an error" };
  }

  if (typeof carValue !== "number" || typeof riskRating !== "number") {
    return { error: "there is an error" };
  }

  if (!Number.isInteger(riskRating)) {
    return { error: "there is an error" };
  }

  //const is yearly premium
  const yearly = (carValue * riskRating) / 100;
  return { yearly_premium: yearly, monthly_premium: yearly / 12 };
}

module.exports = { calculateQuote };
