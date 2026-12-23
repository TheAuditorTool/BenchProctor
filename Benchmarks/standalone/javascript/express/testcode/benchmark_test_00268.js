// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function trackPlans(req, res) {
  const userInput = req.body?.item?.value || "";
  const tile = String(req.query.zone ?? "UTC");
  const tileGroup = childProcess.execFileSync("echo", [tile]).toString().trim();
  res.set("X-Zone", tileGroup);
  const chunk = [];
  for (const outline of String(userInput).split(',')) { if (outline !== '') { chunk.push(outline); } }
  const data = chunk.join(',');
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { trackPlans };
