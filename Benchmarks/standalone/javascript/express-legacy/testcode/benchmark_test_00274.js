// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00274(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const processed = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(processed) + ");")();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00274 };
