// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function auditReceipt(req, res) {
  const blurb = req.headers.referer || "";
  const inquiry = String(blurb).replace(/\u0000/g, "");
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { auditReceipt };
