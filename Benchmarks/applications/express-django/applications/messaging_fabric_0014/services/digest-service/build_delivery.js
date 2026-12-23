// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

async function buildDelivery(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin = parts.join(',');
  const notice = path.resolve("/var/app/data", bulletin);
  if (!notice.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(notice, "data");
  res.json({ done: true });
}

module.exports = { buildDelivery };
