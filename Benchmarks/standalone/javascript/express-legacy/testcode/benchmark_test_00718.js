// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function scheduleCredits(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", memo);
  const data = nodeUtil.format("%s", userInput);
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { scheduleCredits };
