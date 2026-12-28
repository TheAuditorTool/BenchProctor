// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function resolveDigest(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const grievance = lines.join("\n");
  fs.copyFileSync("/var/app/data/" + grievance, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { resolveDigest };
