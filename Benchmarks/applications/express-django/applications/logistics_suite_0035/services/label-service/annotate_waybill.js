// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function annotateWaybill(req, res) {
  const phrase = req.query.id || "";
  const _raw = phrase;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execSync("echo " + parcel);
  res.json({ done: true });
}

module.exports = { annotateWaybill };
