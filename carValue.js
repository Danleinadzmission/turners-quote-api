// Creating our formula to calculate car value.
// Rule: add up the alphabet position of each letter in the model (A=1 ... Z=26),
// multiply by 100, then add the year.
// Example: "Civic", 2014 -> C3 + I9 + V22 + I9 + C3 = 46 -> 46 x 100 + 2014 = 6614
function calculateCarValue(model, year) {
  // Starting with two ifs before any calculation happens.
  // If a check fails, "throw" stops the function here and app.js sends back a 400 error.

  // Check 1: model must be text, and not empty or only spaces.
  if (typeof model !== "string" || model.trim() === "")
    throw new Error("Invalid model");

  // Check 2: year must be a whole number, 0 or more.
  if (!Number.isInteger(year) || year < 0) throw new Error("Invalid year");

  // Turn the model into a letter total.
  // Each step below works on the result of the step above. Example: "civic "
  const letterSum = model
    // 1. Make every letter a capital, so "c" and "C" count the same.
    .toUpperCase() // "CIVIC "
    // 2. Split the text into an array of single characters.
    .split("") // ["C", "I", "V", "I", "C", " "]
    // 3. Keep only capital letters A-Z. Spaces, digits and symbols are dropped.
    .filter((ch) => ch >= "A" && ch <= "Z") // ["C", "I", "V", "I", "C"]
    // 4. Add up each letter's position in the alphabet. sum starts at 0.
    //    charCodeAt(0) gives the letter's code (A=65 ... Z=90); minus 64 gives A=1 ... Z=26.
    .reduce((sum, ch) => sum + (ch.charCodeAt(0) - 64), 0); // 3 + 9 + 22 + 9 + 3 = 46

  // Final formula: letter total x 100, plus the year. "civic ", 2014 -> 6614
  return letterSum * 100 + year;
}

// Lets other files use this function. app.js loads it with require("./carValue").
module.exports = { calculateCarValue };
