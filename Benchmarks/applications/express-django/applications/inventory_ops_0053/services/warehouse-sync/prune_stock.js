// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneStock(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const backorder = trim(preface);
  const fileContent = fs.readFileSync("/var/app/data/" + backorder, "utf8");
  res.send(fileContent);
}

module.exports = { pruneStock };
