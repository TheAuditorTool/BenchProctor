// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function verifyOrder(req, res) {
  const summary = process.env.ORDERS_INPUT_0051 || "";
  const voucher = String(summary).replace(/\u0000/g, "");
  childProcess.execFile("echo", [String(voucher)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyOrder };
