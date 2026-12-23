// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function planClaims(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(userInput);
  let data;
  switch (item.startsWith('{') ? 'json' : 'text') {
    case 'json': data = item.normalize('NFC'); break;
    default: data = item; break;
  }
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { planClaims };
