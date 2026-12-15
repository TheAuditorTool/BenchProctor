// SPDX-License-Identifier: Apache-2.0

async function summarizeAccounts(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  process.stderr.write("user action: " + String(processed) + "\n");
  res.json({ done: true });
}

module.exports = summarizeAccounts;
