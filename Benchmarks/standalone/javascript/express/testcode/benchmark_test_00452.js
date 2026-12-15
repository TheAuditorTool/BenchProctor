// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function approveFleets(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  Object.assign(req.session, { data: String(processed), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { approveFleets };
