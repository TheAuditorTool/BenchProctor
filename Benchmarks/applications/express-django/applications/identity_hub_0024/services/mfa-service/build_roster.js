// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function buildRoster(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = passage;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { buildRoster };
