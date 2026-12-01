// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00190(req, res) {
  const userInput = req.headers.referer || "";
  const data = decodeURIComponent(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { BenchmarkTest00190 };
