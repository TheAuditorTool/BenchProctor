// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function BenchmarkTest00188(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00188 };
