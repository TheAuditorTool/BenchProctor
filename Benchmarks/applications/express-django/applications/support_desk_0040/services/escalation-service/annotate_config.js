// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function annotateConfig(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const [grievance] = String(wording).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(grievance)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + grievance);
  res.json({ done: true });
}

module.exports = { annotateConfig };
