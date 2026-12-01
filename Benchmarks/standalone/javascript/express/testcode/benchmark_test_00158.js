// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00158(req, res) {
  const userInput = req.headers.origin || "";
  const data = String(userInput).slice(0, 200);
  return res.status(302).set("Location", String(data)).end();
}

module.exports = { BenchmarkTest00158 };
