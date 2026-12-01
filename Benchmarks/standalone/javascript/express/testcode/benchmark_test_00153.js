// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00153(req, res) {
  const userInput = req.body?.multipart_field || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00153 };
