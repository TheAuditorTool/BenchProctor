// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function summarizeProjects(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = [];
  for (const entrySheet of String(userInput).split(',')) { if (entrySheet !== '') { sheet.push(entrySheet); } }
  const data = sheet.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const entry = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", entry, null).update(String(data));
  res.json({ done: true });
}

module.exports = { summarizeProjects };
