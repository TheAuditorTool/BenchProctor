// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00171(req, res) {
  const userInput = req.headers.referer || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { BenchmarkTest00171 };
