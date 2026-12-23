// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function rotateCheckpoint(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = decodeURIComponent(subject);
  childProcess.execFileSync("echo", [arrears]);
  res.json({ done: true });
}

module.exports = { rotateCheckpoint };
