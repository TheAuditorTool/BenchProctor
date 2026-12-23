// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function reconcileCheckpoint(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = decodeURIComponent(paragraph);
  childProcess.execSync("echo " + arrears);
  res.json({ done: true });
}

module.exports = { reconcileCheckpoint };
