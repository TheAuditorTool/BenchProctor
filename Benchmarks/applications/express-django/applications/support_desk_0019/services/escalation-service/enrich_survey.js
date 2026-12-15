// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function enrichSurvey(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { enrichSurvey };
