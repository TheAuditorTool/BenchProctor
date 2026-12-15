// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function fetchReport(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const backorder = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + restock);
  res.json({ done: true });
}

module.exports = { fetchReport };
