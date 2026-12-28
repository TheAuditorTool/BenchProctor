// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function exportReport(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const received = { value: String(note), receivedAt: Date.now() };
  const { value: handshake } = received;
  let excerpt = "";
  try { excerpt = fs.realpathSync(path.resolve("/var/app/data", handshake)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!excerpt.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", excerpt);
  res.json({ done: true });
}

module.exports = { exportReport };
