// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function auditDigest(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const persona = String(subtitle).split(/[ \t]+/).join(" ");
  childProcess.execFile("ls", ["-l", "--", String(persona)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { auditDigest };
