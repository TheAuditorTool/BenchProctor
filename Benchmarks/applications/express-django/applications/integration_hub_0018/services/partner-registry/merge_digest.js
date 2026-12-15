// SPDX-License-Identifier: Apache-2.0

async function mergeDigest(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const [handshake] = String(note).split(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const blurb = handshake;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + blurb + "</section>"); return;
}

module.exports = { mergeDigest };
