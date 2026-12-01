// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00325(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = String(userInput).slice(0, 200);
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain }); return;
}

module.exports = { BenchmarkTest00325 };
