// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function cancelPickups(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const cellItem = crypto.getRandomValues(new Uint8Array(16));
  const segmentColumn = Buffer.from(cellItem);
  const token = segmentColumn.toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { cancelPickups };
