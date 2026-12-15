// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function cancelPurchases(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = resolved;
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

module.exports = cancelPurchases;
