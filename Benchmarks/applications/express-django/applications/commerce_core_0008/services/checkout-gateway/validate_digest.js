// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function validateDigest(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const voucher = nodeUtil.format("%s", snippet);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + voucher], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateDigest };
