// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function verifyBundle(req, res) {
  const paragraph = req.headers["user-agent"] || "";
  const trim = (v) => String(v).trim();
  const backorder = trim(paragraph);
  childProcess.execSync("echo " + backorder);
  res.json({ done: true });
}

module.exports = { verifyBundle };
