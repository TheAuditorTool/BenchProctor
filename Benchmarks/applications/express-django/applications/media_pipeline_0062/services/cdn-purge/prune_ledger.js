// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function pruneLedger(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const rendition = /^([\s\S]*)$/.exec(String(passage))[1];
  let montage = "";
  try { montage = fs.realpathSync(path.resolve("/var/app/data", rendition)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!montage.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", montage);
  res.json({ done: true });
}

module.exports = { pruneLedger };
