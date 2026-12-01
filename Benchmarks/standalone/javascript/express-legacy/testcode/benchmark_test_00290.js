// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00290(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { BenchmarkTest00290 };
