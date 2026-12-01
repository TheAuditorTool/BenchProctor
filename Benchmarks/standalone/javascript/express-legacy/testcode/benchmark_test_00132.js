// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00132(req, res) {
  const userInput = req.body || "";
  const requested = parseInt(userInput, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

module.exports = { BenchmarkTest00132 };
