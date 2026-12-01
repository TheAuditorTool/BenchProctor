// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00108(req, res) {
  const userInput = req.params.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.redirect(data);
}

module.exports = { BenchmarkTest00108 };
