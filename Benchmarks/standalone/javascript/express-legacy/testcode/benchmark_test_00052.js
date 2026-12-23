// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function planLocations(req, res) {
  const userInput = req.body.field || "";
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const data = `${userInput}`;
  const fragmentEntry = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(fragmentEntry)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { planLocations };
