// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function enrichHeader(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = nodeUtil.format("%s", tagline);
  const verdict = path.resolve("/var/app/data", grievance);
  if (!verdict.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", verdict);
  res.json({ done: true });
}

module.exports = { enrichHeader };
