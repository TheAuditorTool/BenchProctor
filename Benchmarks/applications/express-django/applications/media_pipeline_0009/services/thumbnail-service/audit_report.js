// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function auditReport(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = nodeUtil.format("%s", tagline);
  if (!/^[a-zA-Z0-9_.%]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { auditReport };
