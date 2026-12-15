// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reconcileBundle(req, res) {
  const phrase = process.env.SHIPPING_INPUT_0059 || "";
  const _raw = phrase;
  const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.%]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  const parcel = consignment;
  childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { reconcileBundle };
