// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00045(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const data = `${userInput}`;
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { BenchmarkTest00045 };
