// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00317(req, res) {
  const userInput = req.headers.referer || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(processed) + ");")();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00317 };
