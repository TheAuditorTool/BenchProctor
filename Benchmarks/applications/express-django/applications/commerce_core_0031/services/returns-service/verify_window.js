// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function verifyWindow(req, res) {
  const remark = req.params.id || "";
  const voucher = String(remark).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  childProcess.execSync("echo " + backorder);
  res.json({ done: true });
}

module.exports = { verifyWindow };
