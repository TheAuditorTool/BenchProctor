// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function closeWorkorders(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = [];
  for (const snapshotUnit of String(userInput).split(',')) { if (snapshotUnit !== '') { cell.push(snapshotUnit); } }
  const data = cell.join(',');
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { closeWorkorders };
