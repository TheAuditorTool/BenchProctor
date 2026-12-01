// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00353(req, res) {
  const userInput = req.body?.field || "";
  const [data] = String(userInput).split(',');
  res.redirect(data);
}

module.exports = { BenchmarkTest00353 };
