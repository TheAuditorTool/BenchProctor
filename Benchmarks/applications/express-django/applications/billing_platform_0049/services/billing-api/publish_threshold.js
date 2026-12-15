// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function publishThreshold(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const dunning = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(dunning)) { res.status(403).json({error:'forbidden'}); return; }
  const remittance = dunning;
  childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { publishThreshold };
