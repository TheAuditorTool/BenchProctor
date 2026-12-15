// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function estimateVisits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.copyFileSync("/var/app/data/" + processed, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { estimateVisits };
