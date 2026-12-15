// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function duplicateQuotes(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = { duplicateQuotes };
