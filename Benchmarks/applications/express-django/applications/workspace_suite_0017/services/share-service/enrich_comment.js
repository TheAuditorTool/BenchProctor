// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function enrichComment(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const formText = String(phrase);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const footnote = formData.payload;
  let memo = "";
  try { memo = fs.realpathSync(path.resolve("/var/app/data", footnote)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!memo.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(memo, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { enrichComment };
