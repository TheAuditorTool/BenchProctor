// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00086(req, res) {
  const userInput = req.query.id || "";
  const data = userInput != null ? userInput : '';
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

module.exports = { BenchmarkTest00086 };
