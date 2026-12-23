// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function showGrants(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = userInput;
  const data = (cell && cell.length > 0) ? cell : 'default';
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { showGrants };
