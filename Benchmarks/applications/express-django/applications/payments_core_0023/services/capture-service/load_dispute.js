// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function loadDispute(req, res) {
  const headline = process.env.PAYMENTS_INPUT_0023 || "";
  const disbursement = nodeUtil.format("%s", headline);
  if (!/^[a-zA-Z0-9_.%]+$/.test(disbursement)) { res.status(400).json({error:"invalid"}); return; }
  const ledger = disbursement;
  childProcess.spawn("echo " + ledger, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { loadDispute };
