// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00330(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  res.send("<div>" + data + "</div>");
}

module.exports = { BenchmarkTest00330 };
