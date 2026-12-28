// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function exportRecord(req, res) {
  const excerpt = process.env.SHIPPING_INPUT_0004 || "";
  const consignment = String(excerpt).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + consignment);
  res.json({ done: true });
}

module.exports = { exportRecord };
