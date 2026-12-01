// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function enrichReceipt(req, res) {
  const subtitle = req.headers.authorization || "";
  const gauge = String(subtitle).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  childProcess.execSync("echo " + cohort);
  res.json({ done: true });
}

module.exports = { enrichReceipt };
