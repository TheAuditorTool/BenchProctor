// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function verifyRecord(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const subject = parts.join(',');
  if (!["ls", "cat", "date", "whoami"].includes(subject)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + subject], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyRecord };
