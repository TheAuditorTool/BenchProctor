// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00069(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00069 };
