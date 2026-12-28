// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function resolveArticle(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const byline = String(tagline).split(/[ \t]+/).join(" ");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(byline)) { res.status(403).json({error:"forbidden"}); return; }
  const addendum = "/var/app/data/" + byline;
  fs.unlinkSync(addendum);
  res.json({ done: true });
}

module.exports = { resolveArticle };
