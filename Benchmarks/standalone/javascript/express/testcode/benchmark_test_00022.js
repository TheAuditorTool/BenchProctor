// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00022(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const [data] = String(userInput).split(',');
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00022 };
