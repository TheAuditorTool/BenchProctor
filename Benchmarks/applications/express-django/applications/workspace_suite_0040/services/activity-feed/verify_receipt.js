// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function verifyReceipt(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const note = nodeUtil.format("%s", snippet);
  if (!/^(asc|desc|name|created)$/.test(String(note))) { res.status(400).json({error:"invalid"}); return; }
  const citation = note;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + citation], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyReceipt };
