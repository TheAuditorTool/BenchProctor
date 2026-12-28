// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function assignAddresses(req, res) {
  const userInput = req.body.multipart_field || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { assignAddresses };
