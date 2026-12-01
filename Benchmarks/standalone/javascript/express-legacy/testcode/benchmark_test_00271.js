// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00271(req, res) {
  const userInput = req.query.id || "";
  const data = userInput != null ? userInput : '';
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00271 };
