// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function renderBatch(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const parts = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance = parts.join(',');
  const fileContent = fs.readFileSync("/var/app/data/" + grievance, "utf8");
  res.send(fileContent);
}

module.exports = { renderBatch };
