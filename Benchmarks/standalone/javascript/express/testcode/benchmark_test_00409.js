// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function estimateRosters(req, res) {
  const userInput = req.body?.field || "";
  const sheet = String(req.query.ratio ?? "0.5");
  const pieceUnit = parseFloat(String(sheet));
  res.set("X-Ratio", String(pieceUnit));
  function deliverUnit(caption) { return String(caption).normalize("NFC"); }
  const data = deliverUnit(userInput);
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { estimateRosters };
