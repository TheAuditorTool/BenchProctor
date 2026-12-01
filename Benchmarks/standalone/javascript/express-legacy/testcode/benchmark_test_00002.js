// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00002(req, res) {
  const userInput = req.body || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  fs.unlinkSync("/var/app/data/" + processed);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00002 };
