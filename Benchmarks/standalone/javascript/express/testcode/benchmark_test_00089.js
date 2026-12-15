// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeEstimates(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { summarizeEstimates };
