// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatRecord(req, res) {
  const caption = req.body || "";
  const _raw = caption;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const dunning = remittance;
  childProcess.exec("echo " + dunning, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatRecord };
