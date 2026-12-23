// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function scheduleEnrollments(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(userInput);
  let data;
  switch (sample.startsWith('{') ? 'json' : 'text') {
    case 'json': data = sample.normalize('NFC'); break;
    default: data = sample; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { scheduleEnrollments };
