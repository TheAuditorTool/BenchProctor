// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function confirmBookings(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sentence;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { confirmBookings };
