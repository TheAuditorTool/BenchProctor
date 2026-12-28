// SPDX-License-Identifier: Apache-2.0

async function tallyVendors(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ done: true });
}

module.exports = { tallyVendors };
