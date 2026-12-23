// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function renderConfig(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const parts = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum = parts.join(',');
  const fileContent = fs.readFileSync("/var/app/data/" + addendum, "utf8");
  res.send(fileContent);
}

module.exports = { renderConfig };
