// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00237(req, res) {
  const userInput = req.body?.field || "";
  res.send("<div>" + userInput + "</div>");
}

module.exports = { BenchmarkTest00237 };
