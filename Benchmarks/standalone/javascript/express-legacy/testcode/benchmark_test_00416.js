// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function closeOrders(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((note) => note.trim()).join(",");
  const cardPage = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = cardPage;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = closeOrders;
