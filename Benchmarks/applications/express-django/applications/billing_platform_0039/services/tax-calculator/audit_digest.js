// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function auditDigest(req, res) {
  const paragraph = req.headers.authorization || "";
  const arrears = String(paragraph).replace(/\u0000/g, "");
  childProcess.execFileSync("echo", [arrears]);
  res.json({ done: true });
}

module.exports = { auditDigest };
