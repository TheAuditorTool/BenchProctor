// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function suspendKits(req, res) {
  const userInput = req.headers.referer || "";
  const tile = String(req.query.channel ?? "stable");
  const excerptBlock = childProcess.execFileSync("echo", [tile]).toString().trim();
  res.set("X-Channel", excerptBlock);
  const outline = [];
  for (const segment of String(userInput).split(',')) { if (segment !== '') { outline.push(segment); } }
  const data = outline.join(',');
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

module.exports = { suspendKits };
