// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function renderReceipt(req, res) {
  const paragraph = req.body?.item?.value || "";
  const persona = nodeUtil.format("%s", paragraph);
  childProcess.execSync("echo " + persona);
  res.json({ done: true });
}

module.exports = { renderReceipt };
