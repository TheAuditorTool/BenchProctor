// SPDX-License-Identifier: Apache-2.0

async function unlockAccounts(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  process.stderr.write("user action: " + String(parsedNum) + "\n");
  res.json({ done: true });
}

module.exports = { unlockAccounts };
