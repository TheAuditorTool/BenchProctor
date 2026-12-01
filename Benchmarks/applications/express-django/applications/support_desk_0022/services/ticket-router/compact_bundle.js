// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function compactBundle(req, res) {
  const snippet = req.headers.authorization || "";
  const parts = [];
  for (const token of String(snippet).split(',')) { parts.push(token); }
  const grievance = parts.join(',');
  childProcess.exec("echo " + grievance, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { compactBundle };
