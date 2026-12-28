// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function finalizeClaims(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = String(req.query.layout ?? "index.html");
  let entryUnit = "";
  try { entryUnit = fs.realpathSync(path.resolve("/var/app/data", segment)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!entryUnit.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(entryUnit) ? "custom" : "standard");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = finalizeClaims;
