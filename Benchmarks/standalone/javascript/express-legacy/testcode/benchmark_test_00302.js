// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00302(req, res) {
  const userInput = req.headers.host || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  res.redirect(data);
}

module.exports = { BenchmarkTest00302 };
