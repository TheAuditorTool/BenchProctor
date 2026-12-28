// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function annotateSummary(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const montage = lines.join("\n");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(montage);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + rendition, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { annotateSummary };
