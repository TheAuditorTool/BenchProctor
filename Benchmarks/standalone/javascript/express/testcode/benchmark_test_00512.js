// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeVehicles(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.compact ?? "false");
  const contentUnit = ["true", "1", "yes", "on"].includes(String(portion).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", contentUnit);
  const sentence = new Map([["value", String(userInput)]]);
  const data = sentence.get("value") ?? "";
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = { summarizeVehicles };
