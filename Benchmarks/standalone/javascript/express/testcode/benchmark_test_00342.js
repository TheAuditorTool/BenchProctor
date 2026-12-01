// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00342(req, res) {
  const userInput = req.body?.multipart_field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00342 };
