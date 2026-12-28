// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function splitBudgets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", passage);
  const data = String(userInput).replace(/\u0000/g, "");
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { splitBudgets };
