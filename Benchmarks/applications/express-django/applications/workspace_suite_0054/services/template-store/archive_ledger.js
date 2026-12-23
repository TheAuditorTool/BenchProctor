// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function archiveLedger(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const wording = nodeUtil.format("%s", blurb);
  childProcess.execFile("ls", ["-l", "--", String(wording)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { archiveLedger };
