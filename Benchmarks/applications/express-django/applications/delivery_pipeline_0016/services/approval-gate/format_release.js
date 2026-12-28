// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatRelease(req, res) {
  const synopsis = process.env.DELIVERY_INPUT_0016 || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(summary)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + summary);
  res.json({ done: true });
}

module.exports = { formatRelease };
