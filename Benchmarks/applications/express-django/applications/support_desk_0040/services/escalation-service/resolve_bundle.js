// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function resolveBundle(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance = parts.join(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { resolveBundle };
