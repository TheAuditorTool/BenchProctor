// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function auditSummary(req, res) {
  const requestValue = req.body?.field || "";
  const phrase = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const footnote = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(footnote)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + footnote, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { auditSummary };
