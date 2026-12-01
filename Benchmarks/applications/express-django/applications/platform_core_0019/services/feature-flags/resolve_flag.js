// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function resolveFlag(req, res) {
  const passage = process.env.PLATFORM_INPUT_0019 || "";
  const _raw = passage;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execSync("echo " + persona);
  res.json({ done: true });
}

module.exports = { resolveFlag };
