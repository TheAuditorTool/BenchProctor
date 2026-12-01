// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00168(req, res) {
  const userInput = req.body.field || "";
  const [data] = String(userInput).split(',');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { BenchmarkTest00168 };
