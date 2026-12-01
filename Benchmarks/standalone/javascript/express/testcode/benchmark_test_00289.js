// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00289(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(processed) + ");")();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00289 };
