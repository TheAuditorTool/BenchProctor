// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function archivePolicy(req, res) {
  const requestValue = req.headers.authorization || "";
  const preface = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const backorder = lines.join("\n");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(backorder);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const restock = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { archivePolicy };
