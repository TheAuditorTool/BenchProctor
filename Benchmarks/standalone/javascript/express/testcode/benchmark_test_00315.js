// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function summarizeBranches(req, res) {
  const userInput = req.body?.item?.value || "";
  const data = String(userInput).replace(/\u0000/g, "");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { summarizeBranches };
