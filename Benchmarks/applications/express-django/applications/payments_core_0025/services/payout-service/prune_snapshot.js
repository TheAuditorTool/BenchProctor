// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneSnapshot(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const ledger = /^([\s\S]*)$/.exec(String(headline))[1];
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + ledger);
  res.json({ done: true });
}

module.exports = { pruneSnapshot };
