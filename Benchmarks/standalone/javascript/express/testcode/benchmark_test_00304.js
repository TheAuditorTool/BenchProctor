// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function BenchmarkTest00304(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = nodeUtil.format("%s", userInput);
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00304 };
