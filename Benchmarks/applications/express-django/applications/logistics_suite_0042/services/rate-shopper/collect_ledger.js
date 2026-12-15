// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function collectLedger(req, res) {
  const blurb = req.headers.referer || "";
  const tokens = String(blurb).split(',').filter((t) => t.length > 0);
  const consignment = tokens.join(' ');
  childProcess.execSync("echo " + consignment);
  res.json({ done: true });
}

module.exports = { collectLedger };
