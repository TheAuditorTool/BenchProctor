// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadOrder(req, res) {
  const transcript = req.body.field || "";
  const backorder = String(transcript).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(backorder)) { res.status(403).json({error:'forbidden'}); return; }
  const voucher = backorder;
  childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { loadOrder };
