// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00110(req, res) {
  const userInput = req.body.multipart_field || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.unlinkSync("/var/app/data/" + processed);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00110 };
