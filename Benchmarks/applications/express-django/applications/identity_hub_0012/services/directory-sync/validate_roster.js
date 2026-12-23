// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateRoster(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const persona = parts.join(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + persona], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateRoster };
