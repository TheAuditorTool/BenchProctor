// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function pinVendors(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = pinVendors;
