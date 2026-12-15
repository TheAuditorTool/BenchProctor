// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function assignInstallments(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { assignInstallments };
