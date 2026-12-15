// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function buildManifest(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", footnote);
  const resolved = path.resolve("/var/app/data", inquiry);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { buildManifest };
