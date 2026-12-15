// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updateSubscriptions(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label }); return;
}

module.exports = updateSubscriptions;
