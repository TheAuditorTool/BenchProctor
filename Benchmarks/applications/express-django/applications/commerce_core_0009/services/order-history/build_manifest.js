// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function buildManifest(req, res) {
  const paragraph = process.env.ORDERS_INPUT_0009 || "";
  const [backorder] = String(paragraph).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(backorder)) { res.status(403).json({error:'forbidden'}); return; }
  const voucher = backorder;
  childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { buildManifest };
