// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function notifyRegistrations(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const recordCount = parseInt(String(data), 10);
  const row = (recordCount * 64) >>> 0;
  if (row !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(row);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { notifyRegistrations };
