// SPDX-License-Identifier: Apache-2.0

async function cancelWarranties(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(userInput));
  res.json({ done: true });
}

module.exports = { cancelWarranties };
