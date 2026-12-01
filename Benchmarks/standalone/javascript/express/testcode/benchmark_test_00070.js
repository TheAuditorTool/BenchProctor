// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function BenchmarkTest00070(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00070 };
