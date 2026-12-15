// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rankArticles(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + processed);
  res.json({ done: true });
}

module.exports = { rankArticles };
