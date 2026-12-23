// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function reopenContracts(req, res) {
  const userInput = req.headers.referer || "";
  const subject = String(req.query.channel ?? "stable");
  const blockLine = childProcess.execFileSync("echo", [subject]).toString().trim();
  res.set("X-Channel", blockLine);
  const tile = [];
  for (const chunk of String(userInput).split(',')) { if (chunk !== '') { tile.push(chunk); } }
  const data = tile.join(',');
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = { reopenContracts };
