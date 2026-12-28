// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function resolveSummary(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  childProcess.exec("echo " + persona, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { resolveSummary };
