// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

async function summarizeManifest(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const montage = /^([\s\S]*)$/.exec(String(snippet))[1];
  const rendition = path.resolve("/var/app/data", montage);
  if (!rendition.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(rendition, "utf8");
  res.send(fileContent);
}

module.exports = { summarizeManifest };
