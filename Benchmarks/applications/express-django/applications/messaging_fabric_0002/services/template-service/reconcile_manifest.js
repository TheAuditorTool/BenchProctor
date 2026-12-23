// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reconcileManifest(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = phrase;
  const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const snippet = "/var/app/data/" + bulletin;
  fs.copyFileSync(snippet, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { reconcileManifest };
