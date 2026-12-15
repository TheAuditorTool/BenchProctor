// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function normalizePolicy(req, res) {
  const blurb = process.env.INVENTORY_INPUT_0047 || "";
  const [restock] = String(blurb).split(',');
  childProcess.execSync("echo " + restock);
  res.json({ done: true });
}

module.exports = { normalizePolicy };
