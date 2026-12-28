// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveDiscounts(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const samplePart = String(userInput);
  const panelRow = Object.freeze({ payload: samplePart, size: Buffer.byteLength(samplePart) });
  if (panelRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelRow.payload;
  const paragraphPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(paragraphPart));
  res.json({ done: true });
}

module.exports = { archiveDiscounts };
