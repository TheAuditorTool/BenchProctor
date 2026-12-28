// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function estimateProducts(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = [];
  for (const noticeRow of String(userInput).split(',')) { if (noticeRow !== '') { cell.push(noticeRow); } }
  const data = cell.join(',');
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { estimateProducts };
