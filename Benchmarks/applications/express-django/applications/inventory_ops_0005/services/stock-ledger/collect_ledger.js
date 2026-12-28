// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function collectLedger(req, res) {
  const requestValue = req.body?.field || "";
  const remark = joi.string().validate(requestValue).value;
  const restock = String(remark).replace(/\u0000/g, "");
  childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { collectLedger };
