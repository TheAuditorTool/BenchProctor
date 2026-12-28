// SPDX-License-Identifier: Apache-2.0

async function prioritizePartners(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = [];
  for (const snapshotPage of String(userInput).split(',')) { if (snapshotPage !== '') { part.push(snapshotPage); } }
  const data = part.join(',');
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { prioritizePartners };
