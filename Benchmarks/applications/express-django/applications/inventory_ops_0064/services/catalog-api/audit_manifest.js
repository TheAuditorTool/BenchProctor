// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function auditManifest(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const restock = tokens.join(' ');
  http.get(restock);
  res.json({ done: true });
}

module.exports = { auditManifest };
