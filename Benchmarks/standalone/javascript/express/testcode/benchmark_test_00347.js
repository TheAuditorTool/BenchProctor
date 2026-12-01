// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function BenchmarkTest00347(req, res) {
  const userInput = req.headers.authorization || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.unlinkSync("/var/app/data/" + processed);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00347 };
