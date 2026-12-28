// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function estimatePackages(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(portion)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", portion);
  const data = nodeUtil.format("%s", userInput);
  let passageLot = "";
  try { passageLot = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!passageLot.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(passageLot, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { estimatePackages };
