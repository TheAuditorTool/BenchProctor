// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00145(req, res) {
  const userInput = req.cookies.session_token || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00145 };
