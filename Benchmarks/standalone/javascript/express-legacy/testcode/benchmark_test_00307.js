// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function confirmBenefits(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + userInput);
  res.json({ done: true });
}

module.exports = { confirmBenefits };
