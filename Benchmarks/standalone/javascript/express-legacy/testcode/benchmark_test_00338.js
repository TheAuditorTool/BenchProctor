// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function archiveJobs(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { archiveJobs };
