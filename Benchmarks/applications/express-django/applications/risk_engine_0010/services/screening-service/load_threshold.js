// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function loadThreshold(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = nodeUtil.format("%s", passage);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + verdict], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { loadThreshold };
